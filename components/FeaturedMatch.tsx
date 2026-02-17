"use client";

export default function FeaturedMatch({ match, onPlay }: any) {
  return (
    <div className="relative rounded-3xl overflow-hidden 
                    group cursor-pointer"
         onClick={() => onPlay(match)}>

      <img
        src={match.thumbnail}
        alt={match.title}
        className="w-full h-[420px] object-cover 
                   group-hover:scale-105 transition duration-500"
      />

      <div className="absolute inset-0 
                      bg-gradient-to-t 
                      from-black/80 via-black/40 to-transparent" />

      <div className="absolute bottom-8 left-8">
        <h2 className="text-3xl font-bold mb-2">
          {match.title}
        </h2>
        <p className="text-gray-300">
          {match.competition}
        </p>
      </div>
    </div>
  );
}
