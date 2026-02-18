import { Flight } from "../../lib/mockData";

interface FlightRouteSummaryProps {
    flight: Flight;
}

export const FlightRouteSummary = ({ flight }: FlightRouteSummaryProps) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center divide-y md:divide-y-0 md:divide-x divide-gray-100">

            {/* Origin */}
            <div className="text-center md:text-left pr-4">
                <div className="text-4xl font-bold text-gray-900">{flight.origin.code}</div>
                <div className="text-sm text-gray-500 font-medium mt-1">{flight.origin.city}</div>
                <div className="mt-4 flex flex-col">
                    <span className="text-xs text-gray-400 uppercase font-semibold">Departure</span>
                    <span className="text-xl font-bold text-gray-900">{flight.times.gateDeparture?.actual || flight.times.gateDeparture?.scheduled}</span>
                </div>
            </div>

            {/* Duration / Progress */}
            <div className="px-4 flex flex-col items-center justify-center py-4 md:py-0">
                <div className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-2">Total Duration</div>
                <div className="text-lg font-bold text-gray-900">{flight.pastFlights[0]?.duration || "7h 45m"}</div>

                <div className="w-full h-2 bg-gray-100 rounded-full relative mt-3 overflow-hidden">
                    <div
                        className="absolute top-0 left-0 h-full bg-green-500 rounded-full"
                        style={{ width: `${flight.progress}%` }}
                    />
                </div>
                <div className="text-xs text-gray-400 mt-2 font-medium">
                    {flight.progress}% Complete
                </div>
            </div>

            {/* Destination */}
            <div className="text-center md:text-right pl-4">
                <div className="text-4xl font-bold text-gray-900">{flight.destination.code}</div>
                <div className="text-sm text-gray-500 font-medium mt-1">{flight.destination.city}</div>
                <div className="mt-4 flex flex-col">
                    <span className="text-xs text-gray-400 uppercase font-semibold">Arrival</span>
                    <span className="text-xl font-bold text-gray-900">{flight.times.gateArrival?.estimated || flight.times.gateArrival?.scheduled}</span>
                </div>
            </div>

        </div>
    );
};
