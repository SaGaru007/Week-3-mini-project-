import { getMatches } from "@/lib/fetchMatches";
import Navbar from "@/components/Navbar";
import Dashboard from "@/components/Dashboard";

export const revalidate = 60;

export default async function ISRPage() {
  const matches = await getMatches();

  return (
    <div className="bg-[#0B0F19] min-h-screen text-white">
      <Navbar />

      <div className="pt-28 max-w-7xl mx-auto px-6">
        <Dashboard matches={matches} />
      </div>
    </div>
  );
}
