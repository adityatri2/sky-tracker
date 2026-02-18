/* eslint-disable @typescript-eslint/no-explicit-any */
'use client';

import { useEffect, useRef, useState } from 'react';
import type { Map, Marker, Polyline } from 'leaflet';

// Define minimal interfaces for what the API returns
interface FlightData {
    id: string;
    latitude: number;
    longitude: number;
    rotation: number;
    flightId: string; // "AA123"
    origin?: { latitude: number; longitude: number; code: string };
    destination?: { latitude: number; longitude: number; code: string };
}

interface GlobalFlightMapContainerProps {
    flightId?: string;
}

export default function GlobalFlightMapContainer({ flightId }: GlobalFlightMapContainerProps) {
    const mapContainer = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<Map | null>(null);
    const markersRef = useRef<any[]>([]); // Track markers/layers
    const polylinesRef = useRef<Polyline[]>([]); // Track lines
    const [flights, setFlights] = useState<FlightData[]>([]);

    // Fetch flights
    useEffect(() => {
        const fetchFlights = async () => {
            try {
                const res = await fetch('/api/flights');
                if (res.ok) {
                    const data = await res.json();
                    setFlights(data);
                }
            } catch (error) {
                console.error('Failed to fetch flights:', error);
            }
        };

        fetchFlights();
        const interval = setInterval(fetchFlights, 10000); // Poll every 10s
        return () => clearInterval(interval);
    }, []);

    // Initialize Map
    useEffect(() => {
        let isMounted = true;

        const initMap = async () => {
            const L = (await import('leaflet')).default;

            if (!isMounted || !mapContainer.current) return;
            if (mapInstance.current) return;

            // Initialize Map centered roughly on US/Atlantic
            const map = L.map(mapContainer.current, {
                center: [30, -40],
                zoom: 3,
                zoomControl: true,
                attributionControl: false
            });

            // Carto Dark Matter (Dark Theme)
            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                subdomains: 'abcd',
                maxZoom: 20,
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
            }).addTo(map);

            mapInstance.current = map;
        };

        initMap();

        return () => {
            isMounted = false;
            if (mapInstance.current) {
                mapInstance.current.remove();
                mapInstance.current = null;
            }
        };
    }, []);

    // Update Markers & Track Flight
    useEffect(() => {
        if (!mapInstance.current || flights.length === 0) return;

        const updateMarkers = async () => {
            const L = (await import('leaflet')).default;
            const map = mapInstance.current;
            if (!map) return;

            // Safely remove tracked markers/lines
            markersRef.current.forEach(layer => layer.remove());
            markersRef.current = [];
            polylinesRef.current.forEach(line => line.remove());
            polylinesRef.current = [];

            // Solid White Plane Icon Generator
            const createPlaneIcon = (rotation: number, isTracked: boolean) => L.divIcon({
                html: `
                  <div class="w-full h-full flex items-center justify-center transform drop-shadow-lg" style="transform: rotate(${rotation}deg);">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="${isTracked ? '#FFFFFF' : '#9CA3AF'}" stroke="${isTracked ? '#2563EB' : '#4B5563'}" stroke-width="2" xmlns="http://www.w3.org/2000/svg">
                         <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                    </svg>
                  </div>
                `,
                className: 'bg-transparent border-none',
                iconSize: [40, 40],
                iconAnchor: [20, 20],
            });

            flights.forEach(flight => {
                const isTracked = flightId && (flight.id === flightId || flight.flightId === flightId);

                // Draw Line for tracked flight
                if (isTracked && flight.origin && flight.destination) {
                    // Origin -> Current -> Destination
                    const routePath = [
                        [flight.origin.latitude, flight.origin.longitude],
                        [flight.latitude, flight.longitude],
                        [flight.destination.latitude, flight.destination.longitude]
                    ] as [number, number][];

                    const polyline = L.polyline(routePath, {
                        color: '#2563EB', // Blue line
                        weight: 3,
                        opacity: 0.8,
                        dashArray: '10, 10', // Dashed line
                        smoothFactor: 1
                    }).addTo(map);
                    polylinesRef.current.push(polyline);

                    // Green Dots for Start/End
                    const originDot = L.circleMarker([flight.origin.latitude, flight.origin.longitude], {
                        radius: 6,
                        fillColor: '#22c55e', // Green-500
                        color: '#ffffff',
                        weight: 2,
                        opacity: 1,
                        fillOpacity: 1
                    }).bindPopup(`Origin: ${flight.origin.code}`).addTo(map);

                    const destDot = L.circleMarker([flight.destination.latitude, flight.destination.longitude], {
                        radius: 6,
                        fillColor: '#22c55e', // Green-500
                        color: '#ffffff',
                        weight: 2,
                        opacity: 1,
                        fillOpacity: 1
                    }).bindPopup(`Destination: ${flight.destination.code}`).addTo(map);

                    markersRef.current.push(originDot, destDot);
                }

                if (flight.latitude && flight.longitude) {
                    const marker = L.marker([flight.latitude, flight.longitude], {
                        icon: createPlaneIcon(flight.rotation || 0, !!isTracked)
                    })
                        .bindPopup(`Flight ${flight.flightId}`)
                        .addTo(map);

                    if (isTracked) {
                        marker.setZIndexOffset(1000); // Put on top
                        // Center map on tracked flight
                        map.flyTo([flight.latitude, flight.longitude], 6, {
                            animate: true,
                            duration: 1.5
                        });
                        marker.openPopup();
                    }

                    markersRef.current.push(marker);
                }
            });
        };

        updateMarkers();
    }, [flights, flightId]);

    return (
        <div
            ref={mapContainer}
            className="w-full h-[500px] rounded-xl overflow-hidden border border-gray-200 shadow-sm relative bg-gray-900"
        />
    );
}
