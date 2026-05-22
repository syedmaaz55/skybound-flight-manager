'use client';
import { useState } from 'react';
import { supabase } from '@/lib/supabase';

export default function BookingForm({ flightId, seatId, seats }: { flightId: string; seatId: string; seats: any[] }) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const details = {
      fullName: formData.get('fullName') as string,
      passportNo: formData.get('passportNo') as string,
      nationality: formData.get('nationality') as string,
    };

    const selectedSeatObj = seats.find(s => s.seat_number === seatId);

    if (!selectedSeatObj) {
      alert("Seat select nahi ho saki!");
      setLoading(false);
      return;
    }

    try {
      const { data: bookingId, error: rpcError } = await supabase.rpc('reserve_seat', {
        p_flight_id: flightId,
        p_seat_id: selectedSeatObj.id,
        p_user_id: null 
      });

      if (rpcError) throw rpcError;

      if (bookingId) {
        const { error: pError } = await supabase.from('passengers').insert([{ 
          booking_id: bookingId, 
          full_name: details.fullName,
          passport_no: details.passportNo,
          nationality: details.nationality
        }]);
        
        if (pError) throw pError;
        
        alert("Booking Successful!");
        window.location.reload(); 
      } else {
        alert("Sorry, seat already taken!");
      }
    } catch (err: any) {
      console.error("Booking Error:", err);
      alert("Error: " + (err.message || "Kuch ghalat ho gaya."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 p-2">
      <h2 className="text-2xl font-black text-white uppercase tracking-tighter mb-6">Passenger Details</h2>
      
      <div className="space-y-4">
        <input 
          name="fullName" 
          placeholder="FULL NAME" 
          required 
          className="w-full p-4 bg-black border-2 border-yellow-400 rounded-xl text-white placeholder-yellow-600 font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400" 
        />
        <input 
          name="passportNo" 
          placeholder="PASSPORT NUMBER" 
          required 
          className="w-full p-4 bg-black border-2 border-yellow-400 rounded-xl text-white placeholder-yellow-600 font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400" 
        />
        <input 
          name="nationality" 
          placeholder="NATIONALITY" 
          required 
          className="w-full p-4 bg-black border-2 border-yellow-400 rounded-xl text-white placeholder-yellow-600 font-bold focus:outline-none focus:ring-2 focus:ring-yellow-400" 
        />
      </div>

      <button 
        type="submit" 
        disabled={loading} 
        className="w-full bg-yellow-400 text-black p-4 rounded-xl font-black text-lg hover:bg-white transition-all disabled:opacity-50 uppercase"
      >
        {loading ? 'PROCESSING...' : 'Confirm Booking'}
      </button>
    </form>
  );
}