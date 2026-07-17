import React, { useState } from "react";
import { GALLERY_PHOTOS } from "../data";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";

export default function PhotoGallery() {
  const [activeTab, setActiveTab] = useState<"all" | "prewedding" | "ceremony" | "reception">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const tabs = [
    { id: "all", label: "Semua" },
    { id: "prewedding", label: "Prewedding" },
    { id: "ceremony", label: "Akad Nikah" },
    { id: "reception", label: "Resepsi" },
  ] as const;

  const filteredPhotos = GALLERY_PHOTOS.filter(
    (photo) => activeTab === "all" || photo.category === activeTab
  );

  const openLightbox = (id: string) => {
    const index = GALLERY_PHOTOS.findIndex((photo) => photo.id === id);
    if (index !== -1) {
      setLightboxIndex(index);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const prevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev !== null && prev > 0 ? prev - 1 : GALLERY_PHOTOS.length - 1));
    }
  };

  const nextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev !== null && prev < GALLERY_PHOTOS.length - 1 ? prev + 1 : 0));
    }
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 py-6 text-center">
      {/* Categories Tabs in a unified glass pill bar */}
      <div className="inline-flex justify-center space-x-1 mb-10 bg-white/40 backdrop-blur-md border border-white/40 rounded-full p-1.5 shadow-sm max-w-full overflow-x-auto no-scrollbar">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 cursor-pointer whitespace-nowrap ${
              activeTab === tab.id
                ? "bg-wedding-rose text-white shadow-md"
                : "text-gray-500 hover:text-wedding-navy hover:bg-white/40"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Grid List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-left">
        {filteredPhotos.map((photo) => (
          <div
            key={photo.id}
            onClick={() => openLightbox(photo.id)}
            className="group relative cursor-pointer overflow-hidden rounded-[24px] glass-card border border-white/50 shadow-md transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
          >
            <div className="aspect-square w-full overflow-hidden bg-white/20 relative">
              <img
                src={photo.url}
                alt={photo.caption}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover transition-all duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="bg-white/30 backdrop-blur-md p-3 rounded-full border border-white/40 text-white shadow-md">
                  <ZoomIn className="w-5 h-5" />
                </div>
              </div>
            </div>
            <div className="p-4 bg-white/50 backdrop-blur-md border-t border-white/20">
              <p className="text-xs font-medium text-wedding-navy truncate">
                {photo.caption}
              </p>
              <span className="text-[9px] font-semibold text-wedding-rose tracking-wider uppercase block mt-1">
                {photo.category === "prewedding"
                  ? "Prewedding"
                  : photo.category === "ceremony"
                  ? "Akad Nikah"
                  : "Resepsi"}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && (
        <div
          onClick={closeLightbox}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-4"
        >
          {/* Lightbox Header */}
          <div className="flex justify-end p-2">
            <button
              onClick={closeLightbox}
              className="text-white/70 hover:text-white p-2 rounded-full hover:bg-white/10 transition-all cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Main Stage */}
          <div className="flex-1 flex items-center justify-center relative w-full max-w-4xl mx-auto">
            {/* Left Nav Button */}
            <button
              onClick={prevPhoto}
              className="absolute left-2 md:-left-12 text-white/70 hover:text-white bg-black/25 hover:bg-black/50 p-3 rounded-full border border-white/10 transition-all z-10 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Img frame */}
            <div className="relative max-h-[75vh] max-w-full flex items-center justify-center">
              <img
                src={GALLERY_PHOTOS[lightboxIndex].url}
                alt={GALLERY_PHOTOS[lightboxIndex].caption}
                referrerPolicy="no-referrer"
                className="max-h-[75vh] max-w-full rounded-lg object-contain shadow-2xl animate-scale-up"
                onClick={(e) => e.stopPropagation()} // Prevents closing on image click
              />
            </div>

            {/* Right Nav Button */}
            <button
              onClick={nextPhoto}
              className="absolute right-2 md:-right-12 text-white/70 hover:text-white bg-black/25 hover:bg-black/50 p-3 rounded-full border border-white/10 transition-all z-10 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Lightbox Footer */}
          <div className="text-center p-4 text-white/90 max-w-2xl mx-auto space-y-1">
            <p className="font-serif text-sm md:text-md font-semibold tracking-wide">
              {GALLERY_PHOTOS[lightboxIndex].caption}
            </p>
            <p className="text-[10px] text-gold-300 uppercase tracking-widest font-semibold">
              Foto {lightboxIndex + 1} dari {GALLERY_PHOTOS.length}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
