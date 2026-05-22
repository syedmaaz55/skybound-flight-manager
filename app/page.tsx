import { supabase } from '@/lib/supabase';
import FlightSearch from '@/components/FlightSearch';

export default async function Home() {
  const { data: flights } = await supabase.from('flights').select('*');

  return (
    <main className="min-h-screen bg-black text-white p-8 md:p-16">
      <header className="mb-16 text-center">
        <h1 className="text-6xl font-black text-yellow-400 mb-4 uppercase tracking-tighter">SkyBound</h1>
        <p className="text-gray-400">Premium flight bookings in style.</p>
      </header>

      {flights ? (
        <FlightSearch flights={flights} />
      ) : (
        <p className="text-center text-gray-500">Loading flights...</p>
      )}
    </main>
  );
}