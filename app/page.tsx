'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { FlightSearch } from './components/FlightSearch';

const BACKGROUND_IMAGES = [
    "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop", // Wing view
    "https://images.unsplash.com/photo-1559096162-b13175c5316e?q=80&w=2000&auto=format&fit=crop", // Cargo plane
    "https://images.unsplash.com/photo-1464037866556-56549c88773d?q=80&w=2000&auto=format&fit=crop", // Sky view
    "https://images.unsplash.com/photo-1520437358207-323b43b50729?q=80&w=2000&auto=format&fit=crop"  // Blue sky plane
];

export default function Home() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    // Change background every 30 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prev) => (prev + 1) % BACKGROUND_IMAGES.length);
        }, 30000); // 30 seconds

        return () => clearInterval(interval);
    }, []);

    const handleSearch = (query: string) => {
        setIsLoading(true);
        router.push(`/flight/${query.toUpperCase()}`);
    };

    return (
        <main className="relative w-full h-screen overflow-hidden bg-black">
            {/* Animated Background Slideshow */}
            {BACKGROUND_IMAGES.map((img, index) => (
                <div
                    key={img}
                    className={`absolute inset-0 z-0 transition-opacity duration-1000 ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                        }`}
                >
                    <div
                        className="absolute inset-0 bg-cover bg-center animate-pan-background"
                        style={{ backgroundImage: `url('${img}')` }}
                    />
                    {/* Dark Overlay for readability */}
                    <div className="absolute inset-0 bg-black/40" />
                </div>
            ))}

            {/* Hero Overlay */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 pointer-events-none">
                <div className="w-full max-w-md space-y-6 text-center pointer-events-auto">

                    <div className="space-y-2">
                        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tighter drop-shadow-2xl">
                            Sky<span className="text-blue-500">Track</span>
                        </h1>
                        <p className="text-base text-gray-200 font-medium drop-shadow-md">
                            Real-time global aviation intelligence
                        </p>
                    </div>

                    <div className="transform transition-all hover:scale-105 duration-300">
                        <FlightSearch
                            onSearch={handleSearch}
                            loading={isLoading}
                        />
                    </div>
                </div>
            </div>
        </main>
    );
}
