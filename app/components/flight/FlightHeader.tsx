import { Plane } from "lucide-react";
import { Flight } from "../../lib/mockData";

interface FlightHeaderProps {
    flight: Flight;
}

export const FlightHeader = ({ flight }: FlightHeaderProps) => {
    return (
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900">
                    {flight.airline} {flight.flightNumber}
                </h1>
                <p className="text-gray-500 mt-1 font-medium">
                    {flight.origin.city} ({flight.origin.code}) → {flight.destination.city} ({flight.destination.code})
                </p>
            </div>

            <div className="flex flex-col items-end">
                <span className="inline-block px-3 py-1 text-sm font-semibold text-green-700 bg-green-100 rounded-full">
                    {flight.statusText}
                </span>
                <a href="#" className="text-sm text-blue-600 hover:underline mt-2 font-medium">
                    Where is my plane now?
                </a>
            </div>
        </div>
    );
};
