export interface AirportInfo {
    code: string;
    city: string;
    name: string; // "Dallas-Fort Worth Intl"
    time: string; // ISO 8601 string
    terminal?: string;
    gate?: string;
    scheduledTime?: string; // For "Scheduled 11:18AM CST"
    latitude: number;
    longitude: number;
}

export interface FlightLog {
    date: string;
    departure: string;
    arrival: string;
    aircraft: string;
    duration: string;
    originCode: string; // "DFW"
    destinationCode: string; // "LHR"
}

export interface Flight {
    id: string;
    airline: string;
    airlineCode: string; // "AAL"
    flightNumber: string; // "123"
    status: "Scheduled" | "In Air" | "Landed" | "Delayed" | "Cancelled";
    statusText: string; // "EXPECTED TO DEPART IN 5 HOURS 26 MINUTES" or "In Air / On Time"
    aircraft: string; // "Boeing 777-300ER"
    aircraftType: string; // "B77W"
    aircraftRegistration?: string; // "N777AN"
    speed: number; // 544 mph
    altitude: number; // 38000 ft
    distance: number; // 3709 mi
    routeText: string; // "KAI ZZZ BRHMA..."
    progress: number; // 0 to 100

    origin: AirportInfo;
    destination: AirportInfo;

    // Specific Times for Sidebar
    times: {
        gateDeparture?: { actual: string, scheduled: string, estimated?: string };
        takeoff?: { actual: string, scheduled: string };
        landing?: { estimated: string, scheduled: string };
        gateArrival?: { estimated: string, scheduled: string };
        taxiTime?: number; // In minutes
        averageDelay?: string; // "Less than 10 minutes"
    };

    upcomingFlights: FlightLog[];
    pastFlights: FlightLog[];
}

// Helper to generate future/past ISO dates relative to now
const getRelativeDate = (hoursOffset: number) => {
    const date = new Date();
    date.setHours(date.getHours() + hoursOffset);
    return date.toISOString();
};

export const mockFlights: Record<string, Flight> = {
    "AA123": {
        id: "AA123",
        airline: "American Airlines",
        airlineCode: "AAL",
        flightNumber: "123",
        status: "In Air",
        statusText: "On Time / In Air",
        aircraft: "Boeing 777-300ER (twin-jet)",
        aircraftType: "B77W",
        aircraftRegistration: "N777AN",
        speed: 584,
        altitude: 36000,
        distance: 4744,
        routeText: "MERIT HFD PUT J581 ENE...",
        progress: 35,
        origin: {
            code: "EWR",
            city: "Newark, NJ",
            name: "Newark Liberty Intl",
            time: getRelativeDate(-2.5),
            scheduledTime: getRelativeDate(-2.5),
            terminal: "C",
            gate: "C120",
            latitude: 40.6895,
            longitude: -74.1745
        },
        destination: {
            code: "LHR",
            city: "London",
            name: "Heathrow",
            time: getRelativeDate(4.5),
            scheduledTime: getRelativeDate(4.5),
            terminal: "5",
            gate: "B34",
            latitude: 51.4700,
            longitude: -0.4543
        },
        times: {
            gateDeparture: { actual: "18:25 EST", scheduled: "18:30 EST" },
            takeoff: { actual: "18:45 EST", scheduled: "18:40 EST" },
            landing: { estimated: "06:15 GMT", scheduled: "06:20 GMT" },
            gateArrival: { estimated: "06:30 GMT", scheduled: "06:35 GMT" },
            taxiTime: 20,
            averageDelay: "15-20 minutes"
        },
        upcomingFlights: [
            { date: "Mon 16-Feb", departure: "18:30 EST", arrival: "06:35 GMT", aircraft: "B77W", duration: "7h 05m", originCode: "EWR", destinationCode: "LHR" },
            { date: "Tue 17-Feb", departure: "18:30 EST", arrival: "06:35 GMT", aircraft: "B77W", duration: "7h 05m", originCode: "EWR", destinationCode: "LHR" },
            { date: "Wed 18-Feb", departure: "18:30 EST", arrival: "06:35 GMT", aircraft: "B77W", duration: "7h 05m", originCode: "EWR", destinationCode: "LHR" },
            { date: "Thu 19-Feb", departure: "18:30 EST", arrival: "06:35 GMT", aircraft: "B77W", duration: "7h 05m", originCode: "EWR", destinationCode: "LHR" },
        ],
        pastFlights: [
            { date: "Sun 15-Feb", departure: "18:15 EST", arrival: "06:20 GMT", aircraft: "B77W", duration: "7h 05m", originCode: "EWR", destinationCode: "LHR" },
            { date: "Sat 14-Feb", departure: "18:30 EST", arrival: "06:10 GMT", aircraft: "B77W", duration: "6h 40m", originCode: "EWR", destinationCode: "LHR" },
            { date: "Fri 13-Feb", departure: "18:28 EST", arrival: "06:15 GMT", aircraft: "B77W", duration: "6h 47m", originCode: "EWR", destinationCode: "LHR" },
            { date: "Thu 12-Feb", departure: "18:35 EST", arrival: "06:25 GMT", aircraft: "B77W", duration: "6h 50m", originCode: "EWR", destinationCode: "LHR" },
            { date: "Wed 11-Feb", departure: "18:30 EST", arrival: "06:30 GMT", aircraft: "B77W", duration: "7h 00m", originCode: "EWR", destinationCode: "LHR" },
        ]
    },
    "DL456": {
        // ... fill when needed, keeping type safety ...
        id: "DL456",
        airline: "Delta Air Lines",
        airlineCode: "DAL",
        flightNumber: "456",
        status: "Scheduled",
        statusText: "Scheduled",
        aircraft: "Airbus A350-900",
        aircraftType: "A359",
        speed: 0,
        altitude: 0,
        distance: 4000,
        routeText: "...",
        progress: 0,
        origin: { code: "ATL", city: "Atlanta", name: "Hartsfield-Jackson", time: getRelativeDate(1), terminal: "I", gate: "F10", latitude: 33.6407, longitude: -84.4277 },
        destination: { code: "CDG", city: "Paris", name: "Charles de Gaulle", time: getRelativeDate(9), terminal: "2E", gate: "K30", latitude: 49.0097, longitude: 2.5479 },
        times: {},
        upcomingFlights: [],
        pastFlights: []
    },
    "BA789": {
        id: "BA789",
        airline: "British Airways",
        airlineCode: "BAW",
        flightNumber: "789",
        status: "Landed",
        statusText: "Arrived",
        aircraft: "Boeing 787-9",
        aircraftType: "B789",
        speed: 0,
        altitude: 0,
        distance: 5000,
        routeText: "...",
        progress: 100,
        origin: { code: "LAX", city: "Los Angeles", name: "Los Angeles Intl", time: getRelativeDate(-12), terminal: "B", gate: "150", latitude: 33.9416, longitude: -118.4085 },
        destination: { code: "LHR", city: "London", name: "Heathrow", time: getRelativeDate(-1), terminal: "5", gate: "A10", latitude: 51.4700, longitude: -0.4543 },
        times: {},
        upcomingFlights: [],
        pastFlights: []
    },
    "UA999": {
        id: "UA999",
        airline: "United Airlines",
        airlineCode: "UAL",
        flightNumber: "999",
        status: "Delayed",
        statusText: "Delayed by 45 mins",
        aircraft: "Boeing 777-200",
        aircraftType: "B772",
        speed: 0,
        altitude: 0,
        distance: 5000,
        routeText: "...",
        progress: 0,
        origin: { code: "SFO", city: "San Francisco", name: "San Francisco Intl", time: getRelativeDate(1), terminal: "I", gate: "G9", latitude: 37.6213, longitude: -122.3790 },
        destination: { code: "HND", city: "Tokyo", name: "Haneda", time: getRelativeDate(12), terminal: "3", gate: "145", latitude: 35.5494, longitude: 139.7798 },
        times: {},
        upcomingFlights: [],
        pastFlights: []
    }
};

export const getFlight = async (id: string): Promise<Flight | null> => {
    await new Promise((resolve) => setTimeout(resolve, 500)); // Faster mock
    return mockFlights[id.toUpperCase()] || null;
};
