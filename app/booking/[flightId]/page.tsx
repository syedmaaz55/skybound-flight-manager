import SeatMap from '@/components/SeatMap';
import BookingFooter from '@/components/BookingFooter';
import { supabase } from '@/lib/supabase';

export default async function BookingPage({ params }: { params: Promise<{ flightId: string }> }) {
  const { flightId } = await params;

  const { data: seats } = await supabase
    .from('seats')
    .select('*')
    .eq('flight_id', flightId);

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Flight: {flightId}</h1>
      {seats && seats.length > 0 ? (
        <>
          <SeatMap seats={seats} />
          <BookingFooter flightId={flightId} seats={seats} />
        </>
      ) : (
        <div className="p-4 bg-red-100">Seats nahi milin!</div>
      )}
    </div>
  );
}