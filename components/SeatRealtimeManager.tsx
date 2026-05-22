'use client';
import { useEffect } from 'react';
import { supabase } from '@/lib/supabase'; // Tumhara supabase client
import { useFlightStore } from '@/store/useFlightStore';

export default function SeatRealtimeManager({ flightId }: { flightId: string }) {
  const setSeats = useFlightStore((state) => state.setSeats); // Make sure tumne store mein setSeats function banaya hai

  useEffect(() => {
    const channel = supabase
      .channel('realtime:seats')
      .on(
        'postgres_changes', 
        { 
          event: 'UPDATE', 
          schema: 'public', 
          table: 'seats',
          filter: `flight_id=eq.${flightId}` 
        }, 
        (payload) => {
          // Jab database mein seat update ho, Zustand store update kar do
          setSeats(payload.new);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [flightId, setSeats]);

  return null; // Ye component kuch render nahi karega
}