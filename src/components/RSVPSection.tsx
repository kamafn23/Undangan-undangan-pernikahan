import React, { useState, useEffect } from "react";
import { RSVP } from "../types";
import { Users, Send, CheckCircle2, AlertCircle } from "lucide-react";

interface RSVPSectionProps {
  defaultGuestName?: string;
}

export default function RSVPSection({ defaultGuestName = "" }: RSVPSectionProps) {
  const [rsvps, setRsvps] = useState<RSVP[]>([]);
  const [name, setName] = useState(defaultGuestName);
  const [status, setStatus] = useState<"attending" | "not_attending">("attending");
  const [guestsCount, setGuestsCount] = useState(1);
  const [message, setMessage] = useState("");
  
  const [loading, setLoading] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Sync default name from URL if provided
  useEffect(() => {
    if (defaultGuestName) {
      setName(defaultGuestName);
    }
  }, [defaultGuestName]);

  const fetchRsvps = async () => {
    try {
      const res = await fetch("/api/rsvps");
      if (res.ok) {
        const data = await res.json();
        setRsvps(data);
      }
    } catch (err) {
      console.error("Gagal mengambil data RSVP:", err);
    }
  };

  useEffect(() => {
    fetchRsvps();
  }, []);

  const totalAttending = rsvps
    .filter((r) => r.status === "attending")
    .reduce((sum, r) => sum + (r.guestsCount || 1), 0);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg("Mohon masukkan nama Anda.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSubmitSuccess(false);

    try {
      const res = await fetch("/api/rsvps", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          status,
          guestsCount: status === "attending" ? guestsCount : 0,
          message: message.trim(),
        }),
      });

      if (res.ok) {
        setSubmitSuccess(true);
        setMessage("");
        if (defaultGuestName === "") {
          setName("");
        }
        fetchRsvps(); // Refresh rsvps list
      } else {
        const data = await res.json();
        setErrorMsg(data.error || "Gagal mengirim konfirmasi RSVP.");
      }
    } catch (err) {
      setErrorMsg("Terjadi kesalahan jaringan. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left: Summary and Info */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
          <div className="glass-card border border-white/40 rounded-[32px] p-6 text-center shadow-md flex-1 flex flex-col justify-center">
            <Users className="w-10 h-10 text-wedding-rose mx-auto mb-3" />
            <h4 className="font-serif text-xl font-semibold text-wedding-navy mb-1">
              Konfirmasi Kehadiran
            </h4>
            <p className="text-xs text-gray-500 mb-6">
              Membantu kami dalam mempersiapkan akomodasi & jamuan terbaik untuk Anda.
            </p>
            <div className="bg-white/60 backdrop-blur-md border border-white/50 rounded-2xl py-4 px-6 inline-block mx-auto">
              <span className="block text-[10px] uppercase tracking-wider font-semibold text-gray-400">
                Total Tamu Menghadiri
              </span>
              <span className="font-serif text-3xl font-bold text-wedding-rose">
                {totalAttending}
              </span>
              <span className="text-sm font-medium text-wedding-navy ml-1">Orang</span>
            </div>
          </div>

          <div className="glass-card border border-white/40 rounded-[32px] p-6 space-y-4 shadow-md">
            <h5 className="font-serif text-md font-semibold text-wedding-navy border-b border-white/30 pb-2">
              Daftar Kehadiran Terbaru
            </h5>
            <div className="max-h-52 overflow-y-auto pr-1 space-y-3 no-scrollbar">
              {rsvps.length === 0 ? (
                <p className="text-xs text-gray-400 text-center py-4 italic">
                  Belum ada konfirmasi kehadiran.
                </p>
              ) : (
                rsvps.slice(-5).reverse().map((rsvp) => (
                  <div key={rsvp.id} className="flex justify-between items-start text-xs border-b border-black/5 pb-2">
                    <div>
                      <span className="font-medium text-gray-800 block truncate max-w-[150px]">
                        {rsvp.name}
                      </span>
                      <span className="text-[10px] text-gray-400">
                        {new Date(rsvp.createdAt).toLocaleDateString("id-ID", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                    </div>
                    <div className="text-right">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          rsvp.status === "attending"
                            ? "bg-green-100 text-green-700"
                            : "bg-rose-100 text-rose-700"
                        }`}
                      >
                        {rsvp.status === "attending" ? `Hadir (${rsvp.guestsCount}pax)` : "Tidak Hadir"}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Right: RSVP Submission Form */}
        <div className="lg:col-span-7 glass-card border border-white/50 rounded-[32px] p-6 md:p-8 shadow-xl">
          <h4 className="font-serif text-2xl font-bold text-wedding-navy mb-2">
            Isi Kehadiran Anda
          </h4>
          <p className="text-xs text-gray-500 mb-6">
            Silakan lengkapi formulir di bawah ini untuk mengonfirmasi kehadiran Anda.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="rsvp-name" className="block text-xs font-semibold text-gray-600 mb-1">
                Nama Lengkap
              </label>
              <input
                id="rsvp-name"
                type="text"
                required
                placeholder="Nama Anda"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/60 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-wedding-rose focus:ring-opacity-40 outline-hidden transition-all shadow-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setStatus("attending")}
                className={`py-3 px-4 rounded-xl border-none text-sm font-semibold transition-all cursor-pointer ${
                  status === "attending"
                    ? "bg-wedding-rose text-white shadow-md"
                    : "bg-white/60 text-gray-600 hover:bg-white/80"
                }`}
              >
                Saya Hadir
              </button>
              <button
                type="button"
                onClick={() => setStatus("not_attending")}
                className={`py-3 px-4 rounded-xl border-none text-sm font-semibold transition-all cursor-pointer ${
                  status === "not_attending"
                    ? "bg-stone-500 text-white shadow-md"
                    : "bg-white/60 text-gray-600 hover:bg-white/80"
                }`}
              >
                Berhalangan Hadir
              </button>
            </div>

            {status === "attending" && (
              <div>
                <label htmlFor="rsvp-guests" className="block text-xs font-semibold text-gray-600 mb-1">
                  Jumlah Tamu / Pax (Termasuk Anda)
                </label>
                <select
                  id="rsvp-guests"
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(Number(e.target.value))}
                  className="w-full bg-white/60 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-wedding-rose focus:ring-opacity-40 outline-hidden transition-all shadow-xs"
                >
                  {[1, 2, 3, 4, 5, 6].map((num) => (
                    <option key={num} value={num}>
                      {num} Orang
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label htmlFor="rsvp-message" className="block text-xs font-semibold text-gray-600 mb-1">
                Catatan Tambahan (Opsional)
              </label>
              <textarea
                id="rsvp-message"
                rows={3}
                placeholder="Tulis ucapan selamat singkat atau info khusus (misal: butuh kursi roda)..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-white/60 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-wedding-rose focus:ring-opacity-40 outline-hidden transition-all resize-none shadow-xs"
              ></textarea>
            </div>

            {submitSuccess && (
              <div className="flex items-center space-x-2 bg-rose-50 border border-rose-200 text-wedding-rose rounded-xl p-4 text-xs">
                <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
                <span>
                  <strong>Konfirmasi berhasil dikirim!</strong> Terima kasih banyak atas konfirmasi kehadiran Anda.
                </span>
              </div>
            )}

            {errorMsg && (
              <div className="flex items-center space-x-2 bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-xs">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-wedding-rose text-white py-3 rounded-xl font-semibold text-sm hover:bg-wedding-navy hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-md disabled:opacity-50 cursor-pointer"
            >
              <span>{loading ? "Mengirim..." : "Kirim Konfirmasi"}</span>
              {!loading && <Send className="w-4 h-4" />}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
}
