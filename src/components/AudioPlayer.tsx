import { useEffect, useRef } from "react";
import { Music, Volume2, VolumeX } from "lucide-react";

interface AudioPlayerProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export default function AudioPlayer({ isPlaying, onTogglePlay }: AudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioUrl = "https://assets.mixkit.co/music/preview/mixkit-love-and-tenderness-1100.mp3";

  useEffect(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio(audioUrl);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.5; // Sweet ambient volume
    }

    if (isPlaying) {
      audioRef.current.play().catch((err) => {
        console.log("Audio playback was blocked or interrupted:", err);
      });
    } else {
      audioRef.current.pause();
    }

    return () => {
      // Pause on unmount
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, [isPlaying]);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={onTogglePlay}
        id="btn-toggle-music"
        className={`flex items-center justify-center w-12 h-12 rounded-full shadow-lg transition-all duration-500 cursor-pointer ${
          isPlaying
            ? "bg-wedding-rose text-white animate-spin-slow hover:bg-wedding-navy"
            : "bg-white text-wedding-rose border border-gold-200 hover:bg-gold-50"
        }`}
        title={isPlaying ? "Matikan Musik" : "Putar Musik"}
      >
        {isPlaying ? (
          <Volume2 className="w-5 h-5" />
        ) : (
          <VolumeX className="w-5 h-5" />
        )}
      </button>

      {/* Elegant visual equalizer bar only visible when playing */}
      {isPlaying && (
        <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 flex items-end space-x-0.5 h-4 bg-white/70 px-2 py-0.5 rounded-full border border-white/50 backdrop-blur-xs">
          <span className="w-0.5 bg-wedding-rose animate-bounce" style={{ animationDelay: "0.1s", height: "100%" }}></span>
          <span className="w-0.5 bg-wedding-rose animate-bounce" style={{ animationDelay: "0.3s", height: "60%" }}></span>
          <span className="w-0.5 bg-wedding-rose animate-bounce" style={{ animationDelay: "0.5s", height: "80%" }}></span>
          <span className="w-0.5 bg-wedding-rose animate-bounce" style={{ animationDelay: "0.2s", height: "50%" }}></span>
        </div>
      )}
    </div>
  );
}
