'use client';
import { useRouter } from 'next/navigation';

export default function RescheduleButton({ bookingId }: { bookingId: string }) {
    const router = useRouter();
    
    return (
        <button 
            onClick={() => router.push(`/reschedule/${bookingId}`)}
            className="text-xs font-black uppercase tracking-widest bg-yellow-400 text-black px-6 py-2 rounded-lg hover:bg-white transition-all"
        >
            RESCHEDULE
        </button>
    );
}