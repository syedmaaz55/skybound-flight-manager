Maaz, samajh gaya. Yeh lo ek professional README.md file ka structure. Isay copy karo aur apni README.md file mein purane code ko hata kar ye paste kar do. Yeh tumhare internship assignment ke liye bilkul best hai.

Flight Management App
A fully responsive, production-like Flight Management web application built with Next.js 14+ (App Router) and Supabase.

🚀 Features
Flight Search & Booking: Search for flights, select seats, and complete the booking flow with PNR generation.

Interactive Seat Map: Visual seat selection with real-time availability updates using Supabase Realtime.

Reschedule & Cancellation: Manage your bookings with DB-level constraints (e.g., 2-hour cancellation rule).

State Management: Uses Zustand with persist middleware for seamless user sessions.

PWA Support: Installable as a Progressive Web App for offline access.

🛠 Tech Stack
Frontend: Next.js 14+, Tailwind CSS, TypeScript

Backend/DB: Supabase (PostgreSQL, Auth, Realtime, RPC Functions)

State Management: Zustand

PWA: next-pwa

📦 Getting Started
Clone the repository:

Bash
git clone <your-repo-url>
cd FLIGHT-MANAGEMENT-APP
Install dependencies:

Bash
npm install
Configure Environment Variables:
Create a .env.local file in the root directory and add:

Code snippet
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
Run the development server:

Bash
npm run dev
🏗 Zustand Store Structure
Our app uses two stores for persistence:

useFlightStore: Manages flight search, seat selection, and booking details. Uses partialize to exclude sensitive data (like passport numbers) from localStorage.

useUserStore: Manages the Supabase auth session token.

🗄 Database Setup
The migration files are located in /supabase/migrations. Ensure all RLS policies are enabled as per the assignment requirements. Use the provided seed script in supabase/seed.sql to initialize your database with test flights and a user account.

🚀 Deployment
This project is optimized for deployment on Vercel. Simply link your GitHub repository to Vercel and ensure your environment variables are configured.

📝 Assignment Status
[x] Task 01: Flight Search & Booking

[x] Task 02: Interactive Seat Map

[x] Task 03: Reschedule & Cancellation Logic

[x] Task 04: Zustand Store with Persist

[x] Task 05: PWA Implementation (Bonus)

Developed for Internship Technical Assignment.