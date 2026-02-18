import { NextResponse } from 'next/server';
import { mockFlights } from '../../lib/mockData';

export async function GET() {
    // Generate simulated live positions based on flight status
    const liveFlights = Object.values(mockFlights).map(flight => {
        let lat = 0, lng = 0, rot = 0;

        // Simple static mocking for demo purposes
        switch (flight.id) {
            case 'AA123': // EWR -> LHR (Atlantic)
                lat = 50.0; lng = -30.0; rot = 90;
                break;
            case 'DL456': // ATL -> CDG
                lat = 35.0; lng = -60.0; rot = 45;
                break;
            case 'BA789': // LAX -> LHR
                lat = 60.0; lng = -80.0; rot = 45;
                break;
            case 'UA999': // SFO -> HND
                lat = 40.0; lng = 160.0; rot = 270;
                break;
            default:
                lat = 30 + Math.random() * 20;
                lng = -100 + Math.random() * 50;
                rot = Math.random() * 360;
        }

        // Add some jitter to simulate movement
        lat += (Math.random() - 0.5) * 0.1;
        lng += (Math.random() - 0.5) * 0.1;

        return {
            id: flight.id,
            flightId: flight.id, // Component expects this field name
            latitude: lat,
            longitude: lng,
            rotation: rot,
            airline: flight.airline,
            // Include route info
            origin: flight.origin,
            destination: flight.destination
        };
    });

    return NextResponse.json(liveFlights);
}
