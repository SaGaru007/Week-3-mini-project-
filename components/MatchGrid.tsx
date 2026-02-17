"use client";

export default function MatchGrid({ matches, onPlay }: any) {
  return (
    <div className="grid md:grid-cols-3 gap-6 mt-10">
      {matches.map((match: any) => (
        <div
          key={match.title}
          onClick={() => onPlay(match)}
          className="bg-white/5 backdrop-blur-md 
                     border border-white/5 
                     rounded-2xl overflow-hidden 
                     hover:scale-[1.02] transition 
                     cursor-pointer">

          <img
            src={match.thumbnail}
            alt={match.title}
            className="h-48 w-full object-cover"
          />

          <div className="p-4">
            <h3 className="font-semibold">
              {match.title}
            </h3>
            <p className="text-sm text-gray-400">
              {match.competition}
            </p>
          </div>

        </div>
      ))}
    </div>
  );
}
