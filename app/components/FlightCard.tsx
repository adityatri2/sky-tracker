import { Plane, MapPin, Clock } from "lucide-react";
import { Flight } from "../lib/mockData";
import { StatusBadge } from "./StatusBadge";

interface FlightCardProps {
    flight: Flight;
}

export const FlightCard = ({ flight }: FlightCardProps) => {
    // Robust date formatting
    const formatDate = (isoString: string) => {
        try {
            const date = new Date(isoString);
            return {
                time: date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
                date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', weekday: 'short' })
            };
        } catch (e) {
            return { time: '--:--', date: '---' };
        }
    };

    const origin = formatDate(flight.origin.time);
    const destination = formatDate(flight.destination.time);

    return (
        <div className="w-full max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-700 px-4">
            {/* Main Card - Solid Dark Theme */}
            <div className="relative overflow-hidden rounded-3xl bg-[#1e293b] border border-gray-700 shadow-2xl">

                {/* Header Section - CSS Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 items-center p-6 bg-[#0f172a] border-b border-gray-700 gap-6">
                    {/* Left: Airline Info */}
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-blue-600/20 text-blue-400 shrink-0">
                            <Plane className="w-6 h-6" />
                        </div>
                        <div>
                            <h2 className="text-xl font-bold text-white tracking-wide">{flight.airline}</h2>
                            <p className="text-sm text-gray-400 font-mono tracking-wider">{flight.aircraft}</p>
                        </div>
                    </div>

                    {/* Right: Flight Status - Aligned Right on Desktop */}
                    <div className="flex items-center gap-4 md:justify-end">
                        <div className="bg-[#1e293b] px-4 py-2 rounded-lg border border-gray-700 flex items-center gap-3">
                            <span className="text-2xl font-black text-white/90 tracking-tighter">{flight.flightNumber}</span>
                            <StatusBadge status={flight.status} />
                        </div>
                    </div>
                </div>

                {/* Route Visualization - 3 Column Grid */}
                <div className="grid grid-cols-[min-content_1fr_min-content] md:grid-cols-[1fr_2fr_1fr] items-center gap-4 md:gap-8 p-6 md:p-12 bg-[#1e293b]">

                    {/* Origin */}
                    <div className="text-center min-w-[80px]">
                        <div className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tighter drop-shadow-lg">{flight.origin.code}</div>
                        <div className="text-xs md:text-sm font-bold text-blue-300 uppercase tracking-widest truncate max-w-[120px] mx-auto">{flight.origin.city}</div>
                    </div>

                    {/* Flight Path Graphic */}
                    <div className="relative flex flex-col items-center justify-center w-full px-2">
                        <div className="text-[10px] md:text-xs font-mono text-gray-400 mb-3 uppercase tracking-wider whitespace-nowrap">Duration: 7h 45m</div>

                        {/* Line Container */}
                        <div className="w-full h-[3px] bg-gray-700 relative rounded-full overflow-hidden">
                            <div className="absolute top-0 left-0 h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" style={{ width: `${flight.progress}%` }} />
                        </div>

                        {/* Moving Plane - Absolute to line container would be safer, but this works if container is relative */}
                        <div
                            className="absolute top-1/2 left-0 w-full h-0 pointer-events-none"
                            style={{ transform: 'translateY(1px)' }}
                        >
                            <div
                                className="absolute top-0 -translate-y-1/2 transition-all duration-1000 ease-out"
                                style={{ left: `calc(${flight.progress}% - 12px)` }}
                            >
                                <div className="bg-blue-600 p-1.5 rounded-full shadow-xl border-2 border-[#1e293b] z-20">
                                    <Plane className="w-3 h-3 text-white rotate-90" fill="currentColor" />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Destination */}
                    <div className="text-center min-w-[80px]">
                        <div className="text-4xl md:text-6xl font-black text-white mb-2 tracking-tighter drop-shadow-lg">{flight.destination.code}</div>
                        <div className="text-xs md:text-sm font-bold text-blue-300 uppercase tracking-widest truncate max-w-[120px] mx-auto">{flight.destination.city}</div>
                    </div>
                </div>

                {/* Details Footer - Grid Layout */}
                <div className="grid grid-cols-1 md:grid-cols-2 bg-gray-700 border-t border-gray-700 divide-y md:divide-y-0 md:divide-x divide-gray-700">

                    {/* Departure Info */}
                    <div className="p-6 bg-[#0f172a] hover:bg-[#1e293b] transition-colors">
                        <div className="flex items-center gap-2 mb-4 text-gray-400 text-xs font-bold uppercase tracking-widest">
                            <MapPin className="w-3 h-3" /> Departure
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <div className="text-2xl md:text-3xl text-white font-bold tracking-tight">{origin.time}</div>
                                <div className="text-sm text-gray-400 font-medium">{origin.date}</div>
                            </div>
                            <div className="flex flex-col gap-2 items-end">
                                <div className="text-right bg-blue-900/20 px-3 py-1.5 rounded-lg border border-blue-500/20 w-fit">
                                    <div className="text-[10px] text-blue-300 uppercase tracking-wider mb-0.5">Gate</div>
                                    <div className="text-lg font-mono text-white">{flight.origin.gate || '-'}</div>
                                </div>
                                <div className="text-right bg-blue-900/20 px-3 py-1.5 rounded-lg border border-blue-500/20 w-fit">
                                    <div className="text-[10px] text-blue-300 uppercase tracking-wider mb-0.5">Term</div>
                                    <div className="text-lg font-mono text-white">{flight.origin.terminal || '-'}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Arrival Info */}
                    <div className="p-6 bg-[#0f172a] hover:bg-[#1e293b] transition-colors">
                        <div className="flex items-center gap-2 mb-4 text-gray-400 text-xs font-bold uppercase tracking-widest">
                            <MapPin className="w-3 h-3" /> Arrival
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <div className="text-2xl md:text-3xl text-white font-bold tracking-tight">{destination.time}</div>
                                <div className="text-sm text-gray-400 font-medium">{destination.date}</div>
                            </div>
                            <div className="flex flex-col gap-2 items-end">
                                <div className="text-right bg-purple-900/20 px-3 py-1.5 rounded-lg border border-purple-500/20 w-fit">
                                    <div className="text-[10px] text-purple-300 uppercase tracking-wider mb-0.5">Gate</div>
                                    <div className="text-lg font-mono text-white">{flight.destination.gate || '-'}</div>
                                </div>
                                <div className="text-right bg-purple-900/20 px-3 py-1.5 rounded-lg border border-purple-500/20 w-fit">
                                    <div className="text-[10px] text-purple-300 uppercase tracking-wider mb-0.5">Term</div>
                                    <div className="text-lg font-mono text-white">{flight.destination.terminal || '-'}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
    );
};
