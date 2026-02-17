import { getMatches } from "@/lib/fetchMatches";
import Navbar from "@/components/Navbar";
import Dashboard from "@/components/Dashboard";

export const revalidate = 60; // ISR for homepage

export default async function HomePage() {
  const matches = await getMatches();

  return (
    <div className="bg-[#0B0F19] min-h-screen text-white">
      <Navbar />

      <div className="pt-40 max-w-7xl mx-auto px-6">
        <Dashboard matches={matches} />
      </div>
    </div>
  );
}
