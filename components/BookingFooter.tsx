'use client';
import { useState } from 'react';
import { useFlightStore } from '@/store/useFlightStore';
import BookingForm from './BookingForm';

export default function BookingFooter({ flightId, seats }: { flightId: string; seats: any[] }) {
  const { selectedSeat } = useFlightStore();
  const [showForm, setShowForm] = useState(false);

  if (!selectedSeat) return null;

  return (
    <>
      {/* Footer Container - Black background with Yellow border */}
      <div className="fixed bottom-0 left-0 w-full p-4 md:p-6 bg-black border-t-4 border-yellow-400 flex justify-between items-center z-50 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
        <div className="text-white">
          <p className="text-xs uppercase tracking-widest text-yellow-400 font-bold">Selected Seat</p>
          <p className="text-2xl font-black">{selectedSeat}</p>
        </div>
        
        <button 
          onClick={() => setShowForm(true)} 
          className="bg-yellow-400 hover:bg-white text-black px-8 py-3 rounded-xl font-black text-lg transition-all transform hover:scale-105"
        >
          CONFIRM SEAT
        </button>
      </div>

      {/* Modal / Overlay */}
      {showForm && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-black border-2 border-yellow-400 p-8 rounded-3xl w-full max-w-md shadow-2xl relative">
            <h2 className="text-white text-2xl font-black mb-6 uppercase">Confirm Booking</h2>
            
            <BookingForm flightId={flightId} seatId={selectedSeat} seats={seats} />
            
            <button 
              onClick={() => setShowForm(false)} 
              className="mt-6 w-full text-yellow-400 font-bold hover:text-white transition-all underline underline-offset-4"
            >
              CANCEL
            </button>
          </div>
        </div>
      )}
    </>
  );
}