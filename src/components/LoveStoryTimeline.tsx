import { LOVE_STORIES } from "../data";
import { Heart } from "lucide-react";

export default function LoveStoryTimeline() {
  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="relative border-l-2 border-dashed border-rose-300/30 md:border-l-0 md:flex md:flex-col md:items-center">
        
        {/* Vertical center line for desktop */}
        <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full border-l-2 border-dashed border-rose-300/30"></div>

        {LOVE_STORIES.map((story, i) => {
          const isEven = i % 2 === 0;

          return (
            <div
              key={story.id}
              className={`relative mb-8 md:mb-12 md:w-1/2 ${
                isEven ? "md:self-start md:pr-10" : "md:self-end md:pl-10"
              }`}
            >
              {/* Timeline marker node */}
              <div
                className={`absolute -left-[17px] md:left-auto top-1.5 w-8 h-8 rounded-full bg-white/70 backdrop-blur-md border-2 border-wedding-rose flex items-center justify-center shadow-md z-10 transition-transform duration-300 hover:scale-125 ${
                  isEven ? "md:-right-[17px]" : "md:-left-[17px]"
                }`}
              >
                <Heart className="w-3.5 h-3.5 text-wedding-rose fill-wedding-rose" />
              </div>

              {/* Story card content */}
              <div className="glass-card border border-white/50 p-6 rounded-3xl shadow-md hover:shadow-xl hover:border-wedding-rose/30 transition-all duration-300 transform hover:-translate-y-1">
                <span className="inline-block px-3 py-1 bg-rose-100/50 text-wedding-rose font-cinzel font-bold text-xs rounded-full mb-3">
                  {story.year}
                </span>
                <h4 className="font-serif text-lg font-bold text-wedding-navy mb-2">
                  {story.title}
                </h4>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {story.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
