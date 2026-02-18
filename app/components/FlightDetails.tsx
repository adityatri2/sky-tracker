import { Plane, Map, Info, AlertTriangle, Share2, Bell } from "lucide-react";
import { Flight, FlightLog } from "../lib/mockData";

interface FlightDetailsProps {
    flight: Flight;
}

export const FlightDetails = ({ flight }: FlightDetailsProps) => {
    return (
        <div className="w-full bg-white text-slate-800 font-sans min-h-screen pb-20">
            {/* Top Navigation Bar / Breadcrumbs (Simplified) */}
            <div className="bg-[#002f5d] text-white px-4 py-2 text-xs font-bold tracking-wide flex justify-between items-center">
                <div className="flex gap-4">
                    <span>FlightAware</span>
                    <span className="opacity-50">Products</span>
                    <span className="opacity-50">Industries</span>
                    <span className="opacity-50">ADS-B</span>
                </div>
                <div className="bg-yellow-500 text-black px-3 py-1 rounded text-[10px] font-black uppercase tracking-wider">Sign Up</div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-6">

                {/* Flight Header */}
                <div className="flex flex-col md:flex-row justify-between items-start mb-6">
                    <div className="flex items-start gap-4">
                        {/* Airline Logo Placeholder */}
                        <div className="w-16 h-16 bg-slate-100 rounded border border-slate-200 flex items-center justify-center p-1">
                            <Plane className="w-8 h-8 text-slate-400 rotate-[-45deg]" />
                        </div>
                        <div>
                            <h1 className="text-3xl font-regular text-slate-700 leading-tight">
                                {flight.airline} {flight.flightNumber}
                            </h1>
                            <div className="text-sm text-slate-500 font-medium">
                                {flight.airlineCode}{flight.flightNumber} / {flight.airlineCode}{flight.flightNumber}
                            </div>
                            <div className="mt-1 text-green-600 font-bold text-sm uppercase tracking-wide flex items-center gap-1">
                                {flight.statusText}
                            </div>
                        </div>
                    </div>
                    <div className="flex gap-2 mt-4 md:mt-0">
                        <button className="bg-[#00a0e2] hover:bg-[#008bc2] text-white px-4 py-2 rounded font-bold text-sm flex items-center gap-2">
                            <Bell className="w-4 h-4" /> Get Alerts
                        </button>
                        <button className="bg-[#00a0e2] hover:bg-[#008bc2] text-white px-3 py-2 rounded font-bold">
                            <Share2 className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Route Bar */}
                <div className="flex justify-between items-end mb-2 px-2">
                    <div className="text-left">
                        <div className="text-4xl font-light text-slate-700">{flight.origin.code}</div>
                        <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">{flight.origin.city}</div>
                    </div>
                    <div className="text-right">
                        <div className="text-4xl font-light text-slate-700">{flight.destination.code}</div>
                        <div className="text-xs font-bold text-slate-900 uppercase tracking-wide">{flight.destination.city}</div>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="relative h-2 bg-slate-200 rounded-full mb-8 mx-2">
                    <div className="absolute top-0 left-0 h-full bg-green-500 rounded-full" style={{ width: `${flight.progress}%` }} />
                    <div className="flex justify-between text-[10px] text-slate-400 mt-3 font-medium uppercase tracking-widest">
                        <span>{flight.origin.name}</span>
                        <span>{flight.distance} mi total travel distance</span>
                        <span>{flight.destination.name}</span>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column: Map & Logs */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Map Placeholder */}
                        <div className="bg-slate-900 rounded-lg overflow-hidden h-[450px] relative border border-slate-300 shadow-sm relative group">
                            {/* Fake Map UI */}
                            <div className="absolute inset-0 bg-[#0f172a] opacity-90" />
                            <div className="absolute inset-0 flex items-center justify-center opacity-30 pointer-events-none">
                                <span className="text-white font-mono text-xs">Interactive Map {flight.origin.code} - {flight.destination.code}</span>
                            </div>
                            {/* Map Controls */}
                            <div className="absolute top-4 left-4 flex flex-col gap-2">
                                <div className="bg-white/90 p-1.5 rounded hover:bg-white cursor-pointer"><span className="text-slate-800 font-bold">+</span></div>
                                <div className="bg-white/90 p-1.5 rounded hover:bg-white cursor-pointer"><span className="text-slate-800 font-bold">-</span></div>
                            </div>
                            <div className="absolute bottom-4 left-4 text-white/50 text-[10px]">FlightAware</div>

                            {/* Plane on specific coordinate (fake) */}
                            <div
                                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                                style={{ transform: `translateX(${flight.progress - 50}px)` }} // Simple animation simulation
                            >
                                <Plane className="text-yellow-400 rotate-45 w-6 h-6 drop-shadow-lg" fill="currentColor" />
                            </div>
                        </div>

                        {/* Past Flights Table */}
                        <div>
                            <h3 className="text-xl font-normal text-slate-700 mb-3 border-b border-slate-200 pb-2">Past Flights</h3>
                            <div className="overflow-x-auto border border-slate-200 rounded bg-white">
                                <table className="w-full text-xs text-left">
                                    <thead className="bg-slate-100 text-slate-500 font-bold uppercase tracking-wider">
                                        <tr>
                                            <th className="px-4 py-2 border-b">Date</th>
                                            <th className="px-4 py-2 border-b">Departure</th>
                                            <th className="px-4 py-2 border-b">Arrival</th>
                                            <th className="px-4 py-2 border-b">Duration</th>
                                            <th className="px-4 py-2 border-b">Aircraft</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-100">
                                        {flight.pastFlights.map((log, i) => (
                                            <tr key={i} className="hover:bg-blue-50/50 transition-colors">
                                                <td className="px-4 py-2 font-medium text-slate-700">{log.date}</td>
                                                <td className="px-4 py-2">
                                                    <div className="font-bold">{log.departure}</div>
                                                    <div className="text-slate-400 text-[10px]">{log.originCode}</div>
                                                </td>
                                                <td className="px-4 py-2">
                                                    <div className="font-bold">{log.arrival}</div>
                                                    <div className="text-slate-400 text-[10px]">{log.destinationCode}</div>
                                                </td>
                                                <td className="px-4 py-2 text-slate-600">{log.duration}</td>
                                                <td className="px-4 py-2 text-blue-600">{log.aircraft}</td>
                                            </tr>
                                        ))}
                                        {flight.pastFlights.length === 0 && (
                                            <tr><td colSpan={5} className="px-4 py-4 text-center text-slate-400 italic">No recent history available</td></tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sidebar Details */}
                    <div className="space-y-6">

                        {/* Flight Times Box */}
                        <div className="bg-slate-50 border border-slate-200 rounded p-0 overflow-hidden">
                            <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 font-bold text-slate-600 text-sm">Departure Times</div>
                            <div className="p-4 grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-[10px] text-slate-500 uppercase font-bold">Gate Departure</div>
                                    <div className="text-lg font-bold text-slate-800">{flight.times.gateDeparture?.actual || '--:--'}</div>
                                    <div className="text-[10px] text-slate-400 line-through">{flight.times.gateDeparture?.scheduled}</div>
                                </div>
                                <div>
                                    <div className="text-[10px] text-slate-500 uppercase font-bold">Takeoff</div>
                                    <div className="text-lg font-bold text-slate-800">{flight.times.takeoff?.actual || '--:--'}</div>
                                    <div className="text-[10px] text-slate-400">Scheduled {flight.times.takeoff?.scheduled}</div>
                                </div>
                            </div>

                            <div className="px-4 py-2 bg-slate-100 border-b border-slate-200 border-t font-bold text-slate-600 text-sm mt-2">Arrival Times</div>
                            <div className="p-4 grid grid-cols-2 gap-4">
                                <div>
                                    <div className="text-[10px] text-slate-500 uppercase font-bold">Landing</div>
                                    <div className="text-lg font-bold text-slate-800">{flight.times.landing?.estimated || '--:--'}</div>
                                    <div className="text-[10px] text-slate-400">Scheduled {flight.times.landing?.scheduled}</div>
                                </div>
                                <div>
                                    <div className="text-[10px] text-slate-500 uppercase font-bold">Gate Arrival</div>
                                    <div className="text-lg font-bold text-slate-800">{flight.times.gateArrival?.estimated || '--:--'}</div>
                                    <div className="text-[10px] text-slate-400">Scheduled {flight.times.gateArrival?.scheduled}</div>
                                </div>
                            </div>
                        </div>

                        {/* Aircraft Details Box */}
                        <div className="border border-slate-200 rounded p-0 overflow-hidden">
                            <div className="px-4 py-2 border-b border-slate-200 font-bold text-slate-600 text-sm bg-white">Aircraft Details</div>
                            <div className="p-4 space-y-3 bg-white text-xs">
                                <div className="flex justify-between">
                                    <span className="font-bold text-slate-700">Aircraft Type</span>
                                    <span className="text-blue-600 cursor-pointer hover:underline">{flight.aircraft}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-bold text-slate-700">Registration</span>
                                    <span className="text-blue-600 cursor-pointer hover:underline">{flight.aircraftRegistration || 'N/A'}</span>
                                </div>
                            </div>

                            <div className="px-4 py-2 border-b border-slate-200 border-t font-bold text-slate-600 text-sm bg-white">Flight Data</div>
                            <div className="p-4 space-y-3 bg-white text-xs">
                                <div className="flex justify-between">
                                    <span className="font-bold text-slate-700">Speed</span>
                                    <span className="text-slate-600">{flight.speed} mph (Filed: {flight.speed} mph)</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-bold text-slate-700">Altitude</span>
                                    <span className="text-slate-600">{flight.altitude} ft (Filed: 36,000 ft)</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="font-bold text-slate-700">Distance</span>
                                    <span className="text-slate-600">Direct: {flight.distance} mi</span>
                                </div>
                                <div className="flex justify-between items-start">
                                    <span className="font-bold text-slate-700 shrink-0">Route</span>
                                    <span className="text-slate-500 text-right font-mono text-[10px] break-all">{flight.routeText}</span>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};
