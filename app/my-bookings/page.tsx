import { supabase } from '@/lib/supabase';
import CancelButton from '@/components/CancelButton';
import RescheduleButton from '@/components/RescheduleButton';
import { unstable_noStore as noStore } from 'next/cache';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default async function MyBookingsPage() {
    noStore();

    // .order() hata diya hai kyunki shayad 'created_at' column nahi hai
    const { data: bookings, error } = await supabase
        .from('bookings')
        .select(`
            id, 
            status, 
            flights (origin, destination, departs_at, flight_no)
        `);

    if (error) {
        return (
            <div className="p-20 text-center text-red-500 font-bold border-2 border-red-500 rounded-3xl m-10">
                DATABASE ERROR: {error.message}
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto p-6 md:p-12 min-h-screen">
            <h1 className="text-4xl font-black text-white mb-12 uppercase tracking-tighter italic">My Bookings</h1>

            {bookings && bookings.length > 0 ? (
                <div className="grid gap-6">
                    {bookings.map((booking: any) => (
                        <div key={booking.id} className="bg-black border-2 border-yellow-400 p-8 rounded-3xl transition-all hover:shadow-[0_0_15px_rgba(250,204,21,0.2)]">
                            {/* Main Card Content */}
                            <div className="flex flex-col md:flex-row justify-between items-start gap-6">
                                
                                {/* Left: Details */}
                                <div>
                                    <h3 className="text-2xl font-black text-white uppercase tracking-tight mb-2">
                                        {booking.flights?.origin || 'N/A'} ➔ {booking.flights?.destination || 'N/A'}
                                    </h3>
                                    <p className="text-yellow-400 font-bold text-sm tracking-widest uppercase">
                                        Flight: {booking.flights?.flight_no || 'N/A'}
                                    </p>
                                    <p className="text-gray-400 font-bold text-sm mt-1">
                                        Departure: {booking.flights?.departs_at ? new Date(booking.flights.departs_at).toLocaleString() : 'N/A'}
                                    </p>
                                </div>

                                {/* Right: Status Badge */}
                                <span className={`self-start px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest ${
                                    booking.status === 'confirmed' ? 'bg-yellow-400 text-black' :
                                    booking.status === 'cancelled' ? 'bg-red-600 text-white' : 'bg-blue-600 text-white'
                                }`}>
                                    {booking.status?.toUpperCase() || 'UNKNOWN'}
                                </span>
                            </div>

                            {/* Buttons Section - Sirf tab dikhega agar CONFIRMED hai */}
                            {booking.status === 'confirmed' && (
                                <div className="mt-8 pt-6 border-t-2 border-yellow-400/30 flex gap-4">
                                    <CancelButton bookingId={booking.id} />
                                    <RescheduleButton bookingId={booking.id} />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 border-2 border-dashed border-yellow-400/30 rounded-3xl">
                    <h2 className="text-xl font-black text-yellow-600 uppercase tracking-widest">No bookings found.</h2>
                </div>
            )}
        </div>
    );
}