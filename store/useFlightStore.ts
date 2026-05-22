import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface FlightStore {
  selectedFlight: any | null;
  selectedSeat: string | null;
  passengerDetails: any | null;
  seats: any[]; // Naya field
  setSelectedFlight: (flight: any) => void;
  setSelectedSeat: (seat: string | null) => void;
  setPassengerDetails: (details: any) => void;
  setSeats: (newSeat: any) => void; // Realtime ke liye
  setAllSeats: (seats: any[]) => void; // Initial load ke liye
  resetStore: () => void;
}

export const useFlightStore = create<FlightStore>()(
  persist(
    (set) => ({
      selectedFlight: null,
      selectedSeat: null,
      passengerDetails: null,
      seats: [], // Initial state
      
      setSelectedFlight: (flight) => set({ selectedFlight: flight }),
      setSelectedSeat: (seat) => set({ selectedSeat: seat }),
      setPassengerDetails: (details) => set({ passengerDetails: details }),
      
      // Realtime update: Sirf specific seat ko update karo
      setSeats: (newSeat) => set((state) => ({
        seats: state.seats.map((s) => (s.id === newSeat.id ? newSeat : s))
      })),
      
      // Initial load: Poora seats array set karo
      setAllSeats: (seats) => set({ seats }),
      
      resetStore: () => set({ 
        selectedFlight: null, 
        selectedSeat: null, 
        passengerDetails: null,
        seats: []
      }),
    }),
    {
      name: 'flight-storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ 
        selectedFlight: state.selectedFlight, 
        selectedSeat: state.selectedSeat 
      }),
    }
  )
);