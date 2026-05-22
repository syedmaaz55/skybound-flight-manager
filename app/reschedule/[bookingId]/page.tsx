'use client';
import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter, useParams } from 'next/navigation';

export default function ReschedulePage() {
    const params = useParams();
    const bookingId = params.bookingId as string;
    const router = useRouter();

    const [loading, setLoading] = useState(true);
    const [flights, setFlights] = useState<any[]>([]);
    const [currentBooking, setCurrentBooking] = useState<any>(null);

    useEffect(() => {
        if (!bookingId) return;

        const fetchData = async () => {
            setLoading(true);
            const { data: booking, error: bError } = await supabase
                .from('bookings')
                .select('*, flights(*)')
                .eq('id', bookingId)
                .single();

            if (booking && !bError) {
                setCurrentBooking(booking);
                const { data: available, error: fError } = await supabase
                    .from('flights')
                    .select('*')
                    .eq('origin', booking.flights.origin)
                    .eq('destination', booking.flights.destination)
                    .neq('id', booking.flight_id);

                if (!fError) setFlights(available || []);
            }
            setLoading(false);
        };
        fetchData();
    }, [bookingId]);

    const handleReschedule = async (newFlightId: string) => {
        const { error } = await supabase
            .from('bookings')
            .update({ flight_id: newFlightId, status: 'confirmed' })
            .eq('id', bookingId);

        if (error) {
            alert("Error: " + error.message);
        } else {
            alert("Flight Rescheduled Successfully!");
            router.push('/my-bookings');
        }
    };

    if (loading) return <div className="p-20 text-center text-yellow-400 font-black text-2xl">LOADING FLIGHTS...</div>;

    return (
        <div className="max-w-4xl mx-auto p-6 md:p-12 min-h-screen">
            <h1 className="text-4xl font-black text-white mb-8 uppercase tracking-tighter italic">Reschedule Flight</h1>

            {/* Current Booking Card */}
            <div className="bg-zinc-900 border-2 border-yellow-400 p-6 rounded-3xl mb-10">
                <p className="text-yellow-400 font-bold text-xs uppercase tracking-widest mb-2">Current Booking</p>
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-2xl font-black text-white uppercase">{currentBooking?.flights.origin} ➔ {currentBooking?.flights.destination}</p>
                    <p className="text-sm font-bold text-gray-400 bg-black px-4 py-1 rounded-full border border-gray-700">PNR: {currentBooking?.pnr_code}</p>
                </div>
            </div>

            <h2 className="text-xl font-black text-white mb-6 uppercase tracking-widest">Select New Flight</h2>
            
            <div className="space-y-6">
                {flights.length > 0 ? (
                    flights.map((flight) => (
                        <div key={flight.id} className="bg-black border border-yellow-400/50 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-center hover:border-yellow-400 transition-all group">
                            <div className="mb-4 md:mb-0">
                                <p className="text-xl font-black text-white uppercase">{flight.flight_no}</p>
                                <p className="text-sm font-bold text-yellow-600 group-hover:text-yellow-400">
                                    {new Date(flight.departs_at).toLocaleString()}
                                </p>
                            </div>
                            <button
                                onClick={() => handleReschedule(flight.id)}
                                className="w-full md:w-auto bg-yellow-400 text-black px-8 py-3 rounded-xl font-black hover:bg-white transition-all"
                            >
                                SELECT FLIGHT
                            </button>
                        </div>
                    ))
                ) : (
                    <p className="text-center text-gray-500 font-bold py-10">NO OTHER FLIGHTS AVAILABLE FOR THIS ROUTE.</p>
                )}
            </div>
        </div>
    );
}