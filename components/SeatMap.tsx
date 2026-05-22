'use client';
import { useFlightStore } from '@/store/useFlightStore';

export default function SeatMap({ seats }: { seats: any[] }) {
  const { selectedSeat, setSelectedSeat } = useFlightStore();

  return (
    <div className="grid grid-cols-4 gap-4 p-6 bg-black rounded-3xl border-2 border-yellow-400">
      {seats.map((seat) => (
        <button
          key={seat.id}
          disabled={!seat.is_available}
          onClick={() => setSelectedSeat(seat.seat_number)}
          className={`
            p-6 rounded-2xl font-black text-lg transition-all duration-300 border-2
            ${!seat.is_available 
              ? 'bg-zinc-900 text-zinc-700 border-zinc-800 cursor-not-allowed opacity-50' 
              : selectedSeat === seat.seat_number 
                ? 'bg-yellow-400 text-black border-yellow-400 scale-105 shadow-[0_0_25px_rgba(250,204,21,0.4)]' 
                : 'bg-black text-yellow-400 border-yellow-400 hover:bg-yellow-400 hover:text-black'
            }
          `}
        >
          {seat.seat_number}
        </button>
      ))}
    </div>
  );
}