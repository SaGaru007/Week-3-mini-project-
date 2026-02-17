"use client";

export default function VideoModal({ match, onClose }: any) {
  if (!match) return null;

  return (
    <div className="fixed inset-0 bg-black/90 
                    flex items-center justify-center 
                    z-50">

      <button
        onClick={onClose}
        className="absolute top-6 right-6 text-white text-2xl">
        ✕
      </button>

      <div className="w-[90%] max-w-5xl">
        <div
          dangerouslySetInnerHTML={{
            __html: match.videos[0].embed,
          }}
        />
      </div>
    </div>
  );
}
    