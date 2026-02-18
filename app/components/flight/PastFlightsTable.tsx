import React from "react";

interface PastFlightLog {
    date: string;
    originCode: string;
    departure: string;
    destinationCode: string;
    arrival: string;
    aircraft: string;
    duration: string;
}

interface Props {
    flight: {
        pastFlights: PastFlightLog[];
    };
}

const PastFlightsTable = ({ flight }: Props) => {
    return (
        <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">
                Past Flights
            </h3>

            <div className="overflow-x-auto border rounded-lg border-gray-200">
                <table className="w-full text-left text-xs text-gray-600">
                    <thead className="bg-gray-50 text-gray-900 font-semibold border-b border-gray-200 text-xs">
                        <tr>
                            <th className="px-4 py-2 whitespace-nowrap">Date</th>
                            <th className="px-4 py-2 whitespace-nowrap">From</th>
                            <th className="px-4 py-2 whitespace-nowrap">To</th>
                            <th className="px-4 py-2 whitespace-nowrap">Aircraft</th>
                            <th className="px-4 py-2 whitespace-nowrap">Duration</th>
                        </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                        {flight.pastFlights.map((log, i) => (
                            <tr
                                key={i}
                                className="hover:bg-gray-50 transition-colors cursor-pointer"
                            >
                                <td className="px-4 py-2 font-medium text-gray-900 whitespace-nowrap">
                                    {log.date}
                                </td>

                                <td className="px-4 py-2">
                                    <span className="font-bold text-gray-900">
                                        {log.originCode}
                                    </span>
                                    <span className="block text-[10px] text-gray-400">
                                        {log.departure}
                                    </span>
                                </td>

                                <td className="px-4 py-2">
                                    <span className="font-bold text-gray-900">
                                        {log.destinationCode}
                                    </span>
                                    <span className="block text-[10px] text-gray-400">
                                        {log.arrival}
                                    </span>
                                </td>

                                <td className="px-4 py-2 text-blue-600 font-medium hover:underline whitespace-nowrap">
                                    {log.aircraft}
                                </td>

                                <td className="px-4 py-2 whitespace-nowrap">
                                    {log.duration}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PastFlightsTable;
