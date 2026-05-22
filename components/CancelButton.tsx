'use client';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';

export default function CancelButton({ bookingId }: { bookingId: string }) {
  const router = useRouter();

  const handleCancel = async () => {
    const confirmed = window.confirm("Are you sure you want to cancel this booking?");
    if (!confirmed) return;

    const { error } = await supabase.rpc('cancel_booking', { p_booking_id: bookingId });

    if (error) {
        console.error("RPC Error:", error);
        alert("Error canceling booking: " + error.message);
    } else {
        router.refresh(); 
    }
  };

  return (
    <button 
      onClick={handleCancel} 
      className="text-xs font-black uppercase tracking-widest border-2 border-white text-white px-6 py-2 rounded-lg 
      hover:bg-red-600 hover:border-red-600 hover:text-white transition-all duration-300"
    >
      CANCEL
    </button>
  );
}