"use client";

import { useState } from "react";
import FeaturedMatch from "./FeaturedMatch";
import MatchGrid from "./MatchGrid";
import VideoModal from "./VideoModal";

export default function Dashboard({ matches }: any) {
  const [selectedMatch, setSelectedMatch] = useState(null);

  const featured = matches[0];

  return (
    <>
      <FeaturedMatch
        match={featured}
        onPlay={setSelectedMatch}
      />

      <MatchGrid
        matches={matches.slice(1, 7)}
        onPlay={setSelectedMatch}
      />

      <VideoModal
        match={selectedMatch}
        onClose={() => setSelectedMatch(null)}
      />
    </>
  );
}
