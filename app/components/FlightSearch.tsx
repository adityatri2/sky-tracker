"use client";

import { Loader2, Plane } from "lucide-react";
import { useState } from "react";

interface FlightSearchProps {
    onSearch: (query: string) => void;
    loading: boolean;
    compact?: boolean;
}

export const FlightSearch = ({ onSearch, loading, compact = false }: FlightSearchProps) => {
    const [query, setQuery] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSearch(query);
    };

    if (compact) {
        return (
            <form onSubmit={handleSubmit} className="relative w-full">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search Flight......"
                    className="w-full bg-blue-800/50 text-white placeholder-blue-300 px-4 py-2 rounded-lg outline-none border border-blue-400/30 focus:border-blue-300 text-sm"
                    disabled={loading}
                />
            </form>
        );
    }


    return (
        <form
            onSubmit={handleSubmit}
            className="relative group w-half max-w-[280px] mx-auto perspective-1000"
        >
            {/* Input Container */}
            <div className="relative flex items-center w-full max-w-[400px] mx-auto bg-white/10 backdrop-blur-xl rounded-full shadow-2xl overflow-hidden transition-all duration-500 ease-out transform group-hover:scale-[1.01] group-hover:-translate-y-1 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] group-focus-within:scale-[1.01] group-focus-within:-translate-y-1 group-focus-within:bg-white/20 ring-0 outline-none py-5">
                {/* Input Field */}
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Flight No."
                    className="w-full bg-transparent text-white placeholder-gray-300 px-8 outline-none border-none ring-0 font-semibold tracking-wide text-center text-3xl relative z-10 h-full"
                    disabled={loading}
                    style={{ boxShadow: "none" }}
                />

                {/* Action Button (Icon) */}
                <button
                    type="submit"
                    disabled={!query.trim() || loading}
                    className="mr-3 p-4 bg-white rounded-full text-black shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-500 ease-out group-hover:rotate-[360deg] group-hover:scale-110 active:scale-95 relative z-20"
                >
                    {loading ? (
                        <Loader2 className="w-8 h-8 animate-spin" />
                    ) : (
                        <Plane className="w-8 h-8 fill-black text-black" />
                    )}
                </button>
            </div>

            {/* 3D Reflection/Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/0 via-blue-400/10 to-blue-500/0 rounded-[100%] blur-xl opacity-0 group-hover:opacity-100 transition duration-700 pointer-events-none transform group-hover:translate-y-4" />
        </form>
    );
};
