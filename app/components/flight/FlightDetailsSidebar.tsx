import { Flight } from "../../lib/mockData";

interface FlightDetailsSidebarProps {
    flight: Flight;
}

export const FlightDetailsSidebar = ({ flight }: FlightDetailsSidebarProps) => {
    return (
        <div className="space-y-6">

            {/* Times Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 font-bold text-gray-900">Flight Times</div>
                <div className="p-6 space-y-4">
                    <div>
                        <div className="text-xs text-gray-500 font-semibold mb-1">DEPARTURE ({flight.origin.code})</div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-gray-600 text-sm">Gate Departure</span>
                            <span className="font-semibold text-gray-900">{flight.times.gateDeparture?.actual}</span>
                        </div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-gray-600 text-sm">Takeoff</span>
                            <span className="font-semibold text-gray-900">{flight.times.takeoff?.actual}</span>
                        </div>
                        <div className="flex justify-between items-baseline text-xs text-gray-400 mt-1">
                            <span>Scheduled</span>
                            <span>{flight.times.gateDeparture?.scheduled}</span>
                        </div>
                    </div>
                    <div className="border-t border-gray-50 pt-4">
                        <div className="text-xs text-gray-500 font-semibold mb-1">ARRIVAL ({flight.destination.code})</div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-gray-600 text-sm">Landing</span>
                            <span className="font-semibold text-gray-900">{flight.times.landing?.estimated}</span>
                        </div>
                        <div className="flex justify-between items-baseline">
                            <span className="text-gray-600 text-sm">Gate Arrival</span>
                            <span className="font-semibold text-gray-900">{flight.times.gateArrival?.estimated}</span>
                        </div>
                        <div className="flex justify-between items-baseline text-xs text-gray-400 mt-1">
                            <span>Scheduled</span>
                            <span>{flight.times.gateArrival?.scheduled}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Aircraft Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 font-bold text-gray-900">Aircraft Details</div>
                <div className="p-6 space-y-4">
                    <div className="flex justify-between">
                        <span className="text-gray-600 text-sm font-medium">Aircraft Type</span>
                        <span className="font-semibold text-blue-600 cursor-pointer hover:underline text-sm text-right">{flight.aircraft}</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600 text-sm font-medium">Registration</span>
                        <span className="font-semibold text-blue-600 cursor-pointer hover:underline text-sm">{flight.aircraftRegistration}</span>
                    </div>
                </div>
            </div>

            {/* Flight Data */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100 font-bold text-gray-900">Flight Data</div>
                <div className="p-6 space-y-4">
                    <div className="flex justify-between">
                        <span className="text-gray-600 text-sm font-medium">Speed</span>
                        <span className="font-semibold text-gray-900 text-sm">{flight.speed} mph</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600 text-sm font-medium">Altitude</span>
                        <span className="font-semibold text-gray-900 text-sm">{flight.altitude} ft</span>
                    </div>
                    <div className="flex justify-between">
                        <span className="text-gray-600 text-sm font-medium">Distance</span>
                        <span className="font-semibold text-gray-900 text-sm">{flight.distance} mi</span>
                    </div>
                </div>
            </div>

        </div>
    );
};
