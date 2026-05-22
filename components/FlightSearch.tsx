'use client';
import { useState } from 'react';
import Link from 'next/link';

export default function FlightSearch({ flights }: { flights: any[] }) {
  const [search, setSearch] = useState('');

  const filtered = flights.filter((f) => 
    f.origin.toLowerCase().includes(search.toLowerCase()) || 
    f.destination.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <div className="max-w-xl mx-auto mb-16">
        <input 
          type="text" 
          placeholder="SEARCH DESTINATION..." 
          className="w-full p-5 rounded-2xl border-2 border-yellow-400 bg-black text-white placeholder-yellow-600 font-bold tracking-widest focus:outline-none focus:ring-2 focus:ring-yellow-400"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filtered.map((f) => (
          <div key={f.id} className="p-6 bg-black border-2 border-yellow-400 rounded-3xl hover:bg-yellow-400 group transition-all duration-300 flex flex-col justify-between">
            
            {/* City Line - Ek line mein */}
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-black text-white group-hover:text-black uppercase tracking-tight">
                {f.origin}
              </h2>
              <span className="text-yellow-400 font-black group-hover:text-black mx-2">— TO —</span>
              <h2 className="text-xl font-black text-white group-hover:text-black uppercase tracking-tight">
                {f.destination}
              </h2>
            </div>
            
            {/* Price and Button */}
            <div className="flex justify-between items-center border-t-2 border-yellow-400 pt-6">
              <span className="text-3xl font-black text-yellow-400 group-hover:text-black">${f.base_price}</span>
              <Link 
                href={`/booking/${f.id}`} 
                className="bg-yellow-400 text-black px-6 py-2 rounded-xl font-black text-sm hover:bg-white transition-all"
              >
                BOOK NOW
              </Link>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}