import { getMatches } from "@/lib/fetchMatches";
import Navbar from "@/components/Navbar";
import Dashboard from "@/components/Dashboard";

export const dynamic = "force-static";

export default async function StaticPage() {
  const matches = await getMatches({
    cache: "force-cache",
  });

  return (
    <div className="bg-[#0B0F19] min-h-screen text-white">
      <Navbar />

      <div className="pt-28 max-w-7xl mx-auto px-6">
        <Dashboard matches={matches} />
      </div>
    </div>
  );
}
