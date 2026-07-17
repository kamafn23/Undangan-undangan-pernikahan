import { useState, useEffect } from "react";
import {
  Heart,
  Calendar,
  MapPin,
  Clock,
  Instagram,
  Compass,
  ChevronDown,
  Sparkles,
  Volume2,
  VolumeX,
} from "lucide-react";

// Imports from data and components
import { BRIDE_INFO, GROOM_INFO, WEDDING_EVENTS } from "./data";
import AudioPlayer from "./components/AudioPlayer";
import CountdownTimer from "./components/CountdownTimer";
import LoveStoryTimeline from "./components/LoveStoryTimeline";
import PhotoGallery from "./components/PhotoGallery";
import RSVPSection from "./components/RSVPSection";
import GuestbookSection from "./components/GuestbookSection";
import GiftSection from "./components/GiftSection";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [guestName, setGuestName] = useState("");

  // Read URL query parameter "?to=Name" for personalized greeting
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get("to");
    if (to) {
      setGuestName(to);
    }
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsPlaying(true);
    // Smooth scroll down to main content
    setTimeout(() => {
      document.getElementById("main-content")?.scrollIntoView({ behavior: "smooth" });
    }, 100);
  };

  const handleTogglePlay = () => {
    setIsPlaying(!isPlaying);
  };

  // Generate Google Calendar Link
  const getGoogleCalendarLink = () => {
    const title = encodeURIComponent("Pernikahan Rian & Amira");
    const dates = "20261010T010000Z/20261010T080000Z"; // UTC time equivalent to 10 Oct 2026 08:00 - 15:00 WIB
    const details = encodeURIComponent(
      "Akad Nikah & Resepsi Pernikahan Ahmad Rian Saputra, S.T. & Amira Jasmine, S.Hum."
    );
    const location = encodeURIComponent("Gedung Bale Asri Pusdai Bandung, Jawa Barat");
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  };

  return (
    <div className="min-h-screen bg-[#f8f5f2] font-sans text-slate-800 antialiased overflow-x-hidden selection:bg-wedding-rose selection:text-white relative">
      
      {/* Decorative Floating Background Blobs for the entire layout */}
      <div className="absolute top-[10%] left-[-100px] w-[500px] h-[500px] bg-rose-200/40 rounded-full blur-[120px] opacity-50 pointer-events-none z-0 animate-scale-slow"></div>
      <div className="absolute top-[30%] right-[-100px] w-[600px] h-[600px] bg-sky-200/40 rounded-full blur-[140px] opacity-50 pointer-events-none z-0 animate-float-slow"></div>
      <div className="absolute top-[60%] left-[-150px] w-[600px] h-[600px] bg-rose-200/30 rounded-full blur-[140px] opacity-45 pointer-events-none z-0 animate-scale-slow"></div>
      <div className="absolute bottom-[5%] right-[-150px] w-[700px] h-[700px] bg-sky-200/45 rounded-full blur-[150px] opacity-50 pointer-events-none z-0 animate-float-slow"></div>

      {/* Floating Audio Player */}
      {isOpen && (
        <AudioPlayer isPlaying={isPlaying} onTogglePlay={handleTogglePlay} />
      )}

      {/* 1. OPENING COVER / LOCK SCREEN (Cinematic Full Screen Overlay) */}
      <div
        id="opening-cover"
        className={`fixed inset-0 z-50 flex flex-col justify-between items-center bg-wedding-navy text-white px-4 py-16 text-center transition-all duration-1000 transform ${
          isOpen ? "-translate-y-full opacity-0 pointer-events-none" : "translate-y-0 opacity-100"
        }`}
      >
        {/* Background Decorative Gold Leaves / Accents */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-wedding-navy/40 via-wedding-navy to-wedding-navy opacity-90 z-0"></div>
        
        {/* Soft floating particles / overlay pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,_transparent_1px),_linear-gradient(90deg,_rgba(255,255,255,0.02)_1px,_transparent_1px)] bg-[size:32px_32px] opacity-20 z-0"></div>

        {/* Top Monogram */}
        <div className="z-10 animate-float-slow">
          <span className="font-script text-5xl md:text-6xl text-rose-300">
            R & A
          </span>
          <div className="h-[1px] w-16 bg-rose-300/50 mx-auto mt-2"></div>
        </div>

        {/* Middle Greeting & Info */}
        <div className="z-10 space-y-6 max-w-xl">
          <p className="text-xs uppercase tracking-[0.25em] text-rose-300 font-semibold">
            Walimatul 'Ursy
          </p>
          <h1 className="font-serif text-3xl md:text-5xl font-bold tracking-wide text-white">
            The Wedding of
          </h1>
          <h2 className="font-serif text-4xl md:text-6xl font-bold text-rose-200 py-2">
            Rian & Amira
          </h2>
          <p className="font-serif text-md md:text-lg italic text-rose-100/90 font-medium">
            Sabtu, 10 Oktober 2026
          </p>
        </div>

        {/* Guest Name Greeting & Button */}
        <div className="z-10 space-y-8 w-full max-w-md">
          {guestName && (
            <div className="space-y-2 bg-white/5 border border-white/10 rounded-2xl p-5 backdrop-blur-md animate-scale-slow">
              <span className="text-[10px] uppercase tracking-widest text-rose-300 font-semibold block">
                Kepada Yth. Bapak/Ibu/Saudara/i:
              </span>
              <span className="font-serif text-lg md:text-xl font-bold text-white block">
                {guestName}
              </span>
              <span className="text-[10px] text-gray-300 block">
                di Tempat
              </span>
            </div>
          )}

          <button
            onClick={handleOpenInvitation}
            id="btn-open-invitation"
            className="bg-wedding-rose hover:bg-rose-700 text-white font-bold py-3.5 px-8 rounded-xl shadow-lg transition-all duration-300 hover:scale-105 inline-flex items-center space-x-2 tracking-wider text-xs uppercase border-none cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Buka Undangan</span>
          </button>
        </div>
      </div>

      {/* 2. MAIN CONTENT AREA */}
      <div id="main-content" className={`relative z-10 ${!isOpen ? "h-screen overflow-hidden" : ""}`}>
        
        {/* HERO / WELCOME SECTION */}
        <section className="relative min-h-[90vh] flex flex-col justify-center items-center bg-wedding-navy/90 text-white px-4 py-20 text-center overflow-hidden">
          {/* Subtle floral background from CDN */}
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600')] bg-cover bg-center opacity-10"></div>
          
          <div className="z-10 space-y-6 max-w-3xl animate-scale-slow">
            <span className="font-script text-4xl text-rose-300">Rian & Amira</span>
            <h3 className="font-serif text-xl md:text-3xl text-rose-100 tracking-wide font-medium italic leading-relaxed">
              "Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu isteri-isteri dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya diantaramu rasa kasih dan sayang..."
            </h3>
            <p className="text-[10px] md:text-xs tracking-wider text-rose-200 uppercase font-semibold">
              — QS. Ar-Rum: 21
            </p>
            
            <div className="py-8">
              <div className="h-[1px] w-28 bg-rose-300/40 mx-auto"></div>
              <div className="font-serif text-sm italic text-gray-300 mt-4 tracking-widest uppercase">
                Menghitung Hari Bahagia
              </div>
            </div>

            {/* Live Ticking Countdown */}
            <CountdownTimer />
          </div>

          <div className="absolute bottom-6 flex flex-col items-center animate-bounce text-rose-300/80">
            <span className="text-[9px] uppercase tracking-widest mb-1 font-semibold">Scroll Ke Bawah</span>
            <ChevronDown className="w-4 h-4" />
          </div>
        </section>

        {/* THE COUPLE / MEMPELAI SECTION */}
        <section id="section-couple" className="py-20 bg-transparent text-center relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 z-10 relative space-y-16">
            
            {/* Greeting Header */}
            <div className="max-w-2xl mx-auto space-y-4">
              <span className="font-script text-4xl text-wedding-rose block">Assalamu’alaikum Wr. Wb.</span>
              <h3 className="font-serif text-xl md:text-2xl font-bold text-wedding-navy">
                Mempelai Pernikahan
              </h3>
              <p className="text-xs md:text-sm text-gray-600 leading-relaxed">
                Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan putra-putri kami:
              </p>
            </div>

            {/* Groom and Bride presentation */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-stretch max-w-4xl mx-auto">
              
              {/* Mempelai Pria (Rian) */}
              <div className="space-y-6 glass-card border border-white/50 p-8 rounded-[32px] shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="w-44 h-44 mx-auto rounded-full overflow-hidden border-4 border-white/60 shadow-md relative">
                  <img
                    src={GROOM_INFO.photo}
                    alt={GROOM_INFO.nickName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif text-xl font-bold text-wedding-navy">
                    {GROOM_INFO.fullName}
                  </h4>
                  <p className="font-script text-3xl text-wedding-rose">
                    ({GROOM_INFO.nickName})
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                    Putra Kedua dari Pasangan:
                  </p>
                  <p className="text-sm font-semibold text-gray-700">
                    {GROOM_INFO.fatherName}
                  </p>
                  <p className="text-sm text-gray-700 font-medium">
                    dan {GROOM_INFO.motherName}
                  </p>
                  
                  <div className="pt-4">
                    <a
                      href={`https://instagram.com/${GROOM_INFO.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs text-wedding-rose hover:text-wedding-navy font-semibold bg-white/40 backdrop-blur-md border border-white/40 px-4 py-1.5 rounded-xl transition-all shadow-xs"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>@{GROOM_INFO.instagram}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Mempelai Wanita (Amira) */}
              <div className="space-y-6 glass-card border border-white/50 p-8 rounded-[32px] shadow-lg transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                <div className="w-44 h-44 mx-auto rounded-full overflow-hidden border-4 border-white/60 shadow-md relative">
                  <img
                    src={BRIDE_INFO.photo}
                    alt={BRIDE_INFO.nickName}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-2">
                  <h4 className="font-serif text-xl font-bold text-wedding-navy">
                    {BRIDE_INFO.fullName}
                  </h4>
                  <p className="font-script text-3xl text-wedding-rose">
                    ({BRIDE_INFO.nickName})
                  </p>
                  <p className="text-xs text-gray-500 leading-relaxed font-semibold">
                    Putri Bungsu dari Pasangan:
                  </p>
                  <p className="text-sm font-semibold text-gray-700">
                    {BRIDE_INFO.fatherName}
                  </p>
                  <p className="text-sm text-gray-700 font-medium">
                    dan {BRIDE_INFO.motherName}
                  </p>

                  <div className="pt-4">
                    <a
                      href={`https://instagram.com/${BRIDE_INFO.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center space-x-1.5 text-xs text-wedding-rose hover:text-wedding-navy font-semibold bg-white/40 backdrop-blur-md border border-white/40 px-4 py-1.5 rounded-xl transition-all shadow-xs"
                    >
                      <Instagram className="w-3.5 h-3.5" />
                      <span>@{BRIDE_INFO.instagram}</span>
                    </a>
                  </div>
                </div>
              </div>

            </div>

            {/* Divider element */}
            <div className="py-6">
              <div className="flex items-center justify-center space-x-4">
                <div className="h-[1px] w-20 bg-rose-300/30"></div>
                <Heart className="w-4 h-4 text-wedding-rose fill-wedding-rose animate-pulse" />
                <div className="h-[1px] w-20 bg-rose-300/30"></div>
              </div>
            </div>

          </div>
        </section>

        {/* 3. LOVE STORY SECTION (Kisah Cinta) */}
        <section id="section-story" className="py-20 bg-transparent relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4">
            
            <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
              <span className="font-script text-3xl text-wedding-rose">Perjalanan Cinta Kami</span>
              <h3 className="font-serif text-3xl font-bold text-wedding-navy">
                Kisah Cinta Rian & Amira
              </h3>
              <p className="text-xs text-gray-500">
                Seuntai kisah indah bagaimana Tuhan mempertemukan kami hingga melangkah menuju ikatan abadi.
              </p>
            </div>

            <LoveStoryTimeline />
          </div>
        </section>

        {/* 4. EVENT DETAILS SECTION (WAKTU & LOKASI) */}
        <section id="section-events" className="py-20 bg-transparent relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4 space-y-16">
            
            <div className="text-center max-w-xl mx-auto space-y-3">
              <span className="font-script text-3xl text-wedding-rose">Informasi Acara</span>
              <h3 className="font-serif text-3xl font-bold text-wedding-navy">
                Waktu & Lokasi Acara
              </h3>
              <p className="text-xs text-gray-500">
                Silakan catat jadwal dan panduan arah peta lokasi acara pernikahan kami di bawah ini.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              {WEDDING_EVENTS.map((evt) => (
                <div
                  key={evt.id}
                  className="glass-card border border-white/50 rounded-[32px] p-6 md:p-8 space-y-6 shadow-xl flex flex-col justify-between hover:scale-[1.01] transition-all duration-300"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-black/5 pb-3">
                      <h4 className="font-serif text-2xl font-bold text-wedding-navy">
                        {evt.title}
                      </h4>
                      <span className="p-2.5 bg-rose-100/50 rounded-xl text-wedding-rose shadow-xs">
                        <Compass className="w-5 h-5" />
                      </span>
                    </div>

                    <div className="space-y-3 text-xs text-gray-600">
                      <div className="flex items-center space-x-2.5">
                        <Calendar className="w-4 h-4 text-wedding-rose flex-shrink-0" />
                        <span className="font-bold text-gray-800">{evt.dateStr}</span>
                      </div>
                      <div className="flex items-center space-x-2.5">
                        <Clock className="w-4 h-4 text-wedding-rose flex-shrink-0" />
                        <span>{evt.time}</span>
                      </div>
                      <div className="flex items-start space-x-2.5">
                        <MapPin className="w-4 h-4 text-wedding-rose flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="font-bold text-gray-800 mb-0.5">{evt.locationName}</p>
                          <p className="text-[11px] leading-relaxed text-gray-500">{evt.address}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Dynamic Google Maps Embed */}
                  <div className="h-44 w-full rounded-2xl overflow-hidden border border-white/40 shadow-inner relative">
                    <iframe
                      src={evt.iframeEmbedSrc}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title={evt.locationName}
                    ></iframe>
                  </div>

                  <div className="space-y-2">
                    <a
                      href={evt.googleMapsLink.replace("output=embed", "")}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-wedding-rose hover:bg-rose-700 text-white text-xs font-semibold py-3 px-4 rounded-xl text-center transition-all flex items-center justify-center space-x-2 shadow-sm"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>Buka di Google Maps</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Save Calendar Button */}
            <div className="text-center pt-4">
              <a
                href={getGoogleCalendarLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center space-x-2 bg-wedding-rose hover:bg-rose-700 text-white text-xs font-bold py-3.5 px-8 rounded-xl shadow-md transition-all cursor-pointer hover:scale-105"
              >
                <Calendar className="w-4 h-4" />
                <span>Simpan Tanggal di Kalender</span>
              </a>
            </div>

          </div>
        </section>

        {/* 5. PHOTO GALLERY SECTION */}
        <section id="section-gallery" className="py-20 bg-transparent relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4">
            
            <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
              <span className="font-script text-3xl text-wedding-rose">Galeri Kenangan</span>
              <h3 className="font-serif text-3xl font-bold text-wedding-navy">
                Momen Indah Kami
              </h3>
              <p className="text-xs text-gray-500">
                Kumpulan potret bahagia kisah perjalanan cinta dan momen prewedding kami.
              </p>
            </div>

            <PhotoGallery />
          </div>
        </section>

        {/* 6. RSVP SECTION */}
        <section id="section-rsvp" className="py-20 bg-transparent border-t border-b border-black/5 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4">
            
            <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
              <span className="font-script text-3xl text-wedding-rose">Buku Tamu & RSVP</span>
              <h3 className="font-serif text-3xl font-bold text-wedding-navy">
                Konfirmasi RSVP
              </h3>
              <p className="text-xs text-gray-500">
                Bantu kami mempersiapkan pesta pernikahan impian dengan memberikan konfirmasi kehadiran Anda.
              </p>
            </div>

            <RSVPSection defaultGuestName={guestName} />
          </div>
        </section>

        {/* 7. DIGITAL GUESTBOOK (Buku Tamu / Ucapan) */}
        <section id="section-guestbook" className="py-20 bg-transparent relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4">
            
            <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
              <span className="font-script text-3xl text-wedding-rose">Untaian Doa Restu</span>
              <h3 className="font-serif text-3xl font-bold text-wedding-navy">
                Buku Tamu Digital
              </h3>
              <p className="text-xs text-gray-500">
                Kumpulan doa, ucapan selamat, dan pesan tulus dari segenap keluarga, kerabat, dan sahabat.
              </p>
            </div>

            <GuestbookSection defaultGuestName={guestName} />
          </div>
        </section>

        {/* 8. GIFT SECTION (KADO DIGITAL) */}
        <section id="section-gift" className="py-20 bg-transparent border-t border-black/5 relative overflow-hidden">
          <div className="max-w-5xl mx-auto px-4">
            <GiftSection />
          </div>
        </section>

        {/* 9. PROTOKOL KESEHATAN & PENUTUP */}
        <footer className="bg-wedding-navy text-white py-16 text-center px-4 relative overflow-hidden">
          <div className="absolute inset-0 z-0 bg-[url('https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=1600')] bg-cover bg-center opacity-5"></div>

          <div className="max-w-2xl mx-auto space-y-8 z-10 relative">
            <div className="space-y-4">
              <span className="font-script text-4xl text-rose-300 block">Terima Kasih</span>
              <p className="text-xs md:text-sm text-gray-300 leading-relaxed max-w-lg mx-auto">
                Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.
              </p>
              <p className="text-[11px] text-rose-300/80 font-semibold tracking-wider uppercase mt-4">
                Kami yang Berbahagia,
              </p>
              <p className="font-serif text-2xl font-bold text-rose-100 mt-2">
                Kel. Rian & Amira
              </p>
            </div>

            {/* Small separator */}
            <div className="flex items-center justify-center space-x-3 py-4">
              <div className="h-[1px] w-12 bg-rose-300/40"></div>
              <Heart className="w-3 h-3 text-rose-300 fill-rose-300" />
              <div className="h-[1px] w-12 bg-rose-300/40"></div>
            </div>

            <div className="space-y-1 text-[10px] text-gray-400">
              <p>© 2026 Rian & Amira Wedding. All Rights Reserved.</p>
              <p>Dibuat dengan cinta untuk pernikahan impian kami.</p>
            </div>
          </div>
        </footer>

      </div>
    </div>
  );
}
