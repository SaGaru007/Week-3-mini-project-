"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

export default function Navbar() {
  const router = useRouter();
  const [query, setQuery] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    router.push(`/matches?search=${query}`);
    setQuery("");
  };

  return (
    <div className="fixed top-6 left-0 w-full z-50 flex justify-center">
      <div className="w-[95%] max-w-7xl 
                      bg-gradient-to-r 
                      from-[#0f172a]/80 to-[#111827]/80 
                      backdrop-blur-xl 
                      border border-white/10 
                      rounded-3xl 
                      px-8 py-4 
                      flex justify-between items-center 
                      shadow-2xl">

        {/* LEFT */}
        <div className="flex items-center gap-10">
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 bg-gradient-to-tr 
                            from-green-400 to-emerald-600 
                            rounded-full" />
            <span className="font-semibold text-white text-lg">
              SportZone
            </span>
          </Link>

          <div className="flex items-center gap-8 text-sm text-gray-300">
            <Link href="/" className="hover:text-white transition">
              Home
            </Link>
            <Link href="/matches" className="hover:text-white transition">
              Matches
            </Link>
            <Link href="/leagues" className="hover:text-white transition">
              Leagues
            </Link>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-4">

          {/* Search Form */}
          <form onSubmit={handleSearch} className="flex items-center 
                                                  bg-white/5 
                                                  border border-white/10 
                                                  rounded-full px-3">
            <Search size={16} className="text-gray-400 mr-2" />
            <input
              type="text"
              placeholder="Search team..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="bg-transparent outline-none 
                         text-sm text-white 
                         placeholder-gray-400 py-1 w-32"
            />
          </form>

          <Link 
            href="/login"
            className="px-5 py-2 
                       bg-gradient-to-r 
                       from-green-500 to-emerald-600 
                       rounded-full 
                       text-sm font-medium">
            Login
          </Link>
        </div>
      </div>
    </div>
  );
}
