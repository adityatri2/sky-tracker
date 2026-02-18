import { Flight } from "../../lib/mockData";

interface UpcomingFlightsTableProps {
    flight?: Flight;
}

export const UpcomingFlightsTable = ({ flight }: UpcomingFlightsTableProps) => {
    // Safety check if flight or upcomingFlights is missing
    if (!flight || !flight.upcomingFlights || flight.upcomingFlights.length === 0) {
        return (
            <div>
                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                    Upcoming Flights
                    <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">Automated</span>
                </h3>
                <div className="text-sm text-gray-500 italic text-center py-4 bg-gray-50 rounded border border-gray-100">
                    No upcoming flights scheduled for this aircraft.
                </div>
            </div>
        );
    }

    return (
        <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                Upcoming Flights
                <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">Automated</span>
            </h3>
            <div className="overflow-x-auto border rounded-lg border-gray-200">
                <table className="w-full text-left text-sm text-gray-600">
                    <thead className="bg-gray-50 text-gray-900 font-semibold border-b border-gray-200">
                        <tr>
                            <th className="px-6 py-3 whitespace-nowrap">Date</th>
                            <th className="px-6 py-3 whitespace-nowrap">Flight</th>
                            <th className="px-6 py-3 whitespace-nowrap">Origin</th>
                            <th className="px-6 py-3 whitespace-nowrap">Destination</th>
                            <th className="px-6 py-3 whitespace-nowrap">Departure</th>
                            <th className="px-6 py-3 whitespace-nowrap">Arrival</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {flight.upcomingFlights.map((log, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition-colors cursor-pointer">
                                <td className="px-6 py-3 font-medium text-gray-900 whitespace-nowrap">{log.date}</td>
                                <td className="px-6 py-3 text-blue-600 font-medium hover:underline">{flight.airlineCode}{flight.flightNumber}</td>
                                <td className="px-6 py-3 font-bold text-gray-900">{log.originCode}</td>
                                <td className="px-6 py-3 font-bold text-gray-900">{log.destinationCode}</td>
                                <td className="px-6 py-3">{log.departure}</td>
                                <td className="px-6 py-3">{log.arrival}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};
