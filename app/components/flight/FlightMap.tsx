'use client';

import { useEffect, useRef } from 'react';

interface FlightMapProps {
    origin: [number, number];       // [lat, lng]
    destination: [number, number];  // [lat, lng]
    progress: number;              // 0 to 1
}

/* ✈️ Generate smooth aviation arc */
function createArc(
    start: [number, number],
    end: [number, number],
    points = 80
) {
    const result: [number, number][] = [];

    for (let i = 0; i <= points; i++) {
        const t = i / points;
        // Calculate interpolated position
        const lat = (1 - t) * start[0] + t * end[0] + 12 * Math.sin(Math.PI * t); // Curve offset
        const lng = (1 - t) * start[1] + t * end[1];
        result.push([lat, lng]);
    }

    return result;
}

export default function FlightMap({
    origin,
    destination,
    progress,
}: FlightMapProps) {
    const mapContainer = useRef<HTMLDivElement>(null);
    const mapInstance = useRef<any>(null);

    useEffect(() => {
        let isMounted = true;

        const initMap = async () => {
            // 1. Dynamic Import inside useEffect (SSR Safe)
            const L = (await import('leaflet')).default;

            if (!isMounted || !mapContainer.current) return;
            if (mapInstance.current) return; // Already initialized

            // 2. Initialize Map
            const map = L.map(mapContainer.current, {
                center: origin,
                zoom: 4,
                zoomControl: true,
                scrollWheelZoom: true,
                attributionControl: true,
            });

            // 3. Carto Light Basemap
            L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
                subdomains: 'abcd',
                maxZoom: 20
            }).addTo(map);

            mapInstance.current = map;

            // 4. Update Markers & Path
            updateMapVisuals(L, map);
        };

        const updateMapVisuals = (L: any, map: any) => {
            if (!map) return;

            // Clear previous layers (except tiles)
            map.eachLayer((layer: any) => {
                if (!layer._url) {
                    layer.remove();
                }
            });

            // Calculate Props
            const arcPoints = createArc(origin, destination);
            const currentLat = origin[0] + (destination[0] - origin[0]) * progress;
            const currentLng = origin[1] + (destination[1] - origin[1]) * progress;
            const currentPos: [number, number] = [currentLat, currentLng];

            // Polyline
            L.polyline(arcPoints, {
                color: '#2563eb',
                weight: 3,
                dashArray: '6 6',
                opacity: 0.9,
                lineCap: 'round',
            }).addTo(map);

            // Icons
            const airportIcon = L.divIcon({
                html: `<div style="
          width:14px;
          height:14px;
          background:#111827;
          border-radius:50%;
          border:3px solid white;
          box-shadow:0 0 0 2px #111827;
        "></div>`,
                className: '',
                iconSize: [14, 14],
            });

            const planeIcon = L.divIcon({
                html: `
          <div style="transform: rotate(45deg);">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="#2563eb" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 16L22 12L2 8V13L16 16L2 19V16Z" stroke="white" stroke-width="1.5" stroke-linejoin="round"/>
            </svg>
          </div>
        `,
                className: '',
                iconSize: [28, 28],
                iconAnchor: [14, 14],
            });

            // Add Markers
            L.marker(origin, { icon: airportIcon }).addTo(map);
            L.marker(destination, { icon: airportIcon }).addTo(map);
            L.marker(currentPos, { icon: planeIcon }).addTo(map);

            // Fit Bounds
            const bounds = L.latLngBounds([origin, destination]);
            map.fitBounds(bounds, { padding: [50, 50] });
        };

        initMap();

        // Cleanup
        return () => {
            isMounted = false;
            if (mapInstance.current) {
                mapInstance.current.remove();
                mapInstance.current = null;
            }
        };
    }, [origin, destination, progress]);

    return (
        <div
            ref={mapContainer}
            className="w-full h-[480px] rounded-xl overflow-hidden border border-gray-200 shadow-sm z-0 relative bg-gray-50"
        />
    );
}
