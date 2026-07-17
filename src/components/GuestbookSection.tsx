import React, { useState, useEffect } from "react";
import { GuestbookMessage } from "../types";
import { MessageSquare, Heart, Send, Sparkles } from "lucide-react";

interface GuestbookSectionProps {
  defaultGuestName?: string;
}

export default function GuestbookSection({ defaultGuestName = "" }: GuestbookSectionProps) {
  const [messages, setMessages] = useState<GuestbookMessage[]>([]);
  const [name, setName] = useState(defaultGuestName);
  const [relationship, setRelationship] = useState<"family" | "friend" | "colleague" | "other">("friend");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    if (defaultGuestName) {
      setName(defaultGuestName);
    }
  }, [defaultGuestName]);

  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/guestbook");
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (err) {
      console.error("Gagal memuat pesan buku tamu:", err);
    }
  };

  useEffect(() => {
    fetchMessages();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) {
      setErrorMsg("Nama dan ucapan harus diisi.");
      return;
    }

    setLoading(true);
    setErrorMsg("");
    setSuccess(false);

    try {
      const res = await fetch("/api/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          relationship,
          message: message.trim(),
        }),
      });

      if (res.ok) {
        setSuccess(true);
        setMessage("");
        if (!defaultGuestName) {
          setName("");
        }
        fetchMessages();
      } else {
        const data = await res.json();
        setErrorMsg(data.error || "Gagal mengirim pesan.");
      }
    } catch (err) {
      setErrorMsg("Gagal menghubungi server. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  const getRelationshipBadge = (rel: string) => {
    const badges: Record<string, { label: string; style: string }> = {
      family: { label: "Keluarga", style: "bg-red-50 text-red-600 border-red-200" },
      friend: { label: "Sahabat", style: "bg-blue-50 text-blue-600 border-blue-200" },
      colleague: { label: "Rekan Kerja", style: "bg-amber-50 text-amber-600 border-amber-200" },
      other: { label: "Tamu", style: "bg-gray-50 text-gray-600 border-gray-200" },
    };
    return badges[rel] || badges.other;
  };

  const getAvatarBgColor = (name: string) => {
    const colors = [
      "bg-emerald-100 text-emerald-700",
      "bg-rose-100 text-rose-700",
      "bg-sky-100 text-sky-700",
      "bg-purple-100 text-purple-700",
      "bg-amber-100 text-amber-700",
      "bg-indigo-100 text-indigo-700",
    ];
    let sum = 0;
    for (let i = 0; i < name.length; i++) {
      sum += name.charCodeAt(i);
    }
    return colors[sum % colors.length];
  };

  return (
    <div className="w-full max-w-4xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Form */}
        <div className="lg:col-span-5 glass-card border border-white/50 rounded-[32px] p-6 shadow-xl">
          <div className="flex items-center space-x-2 mb-4 text-wedding-rose">
            <Sparkles className="w-5 h-5" />
            <h4 className="font-serif text-xl font-bold text-wedding-navy">
              Kirim Doa & Ucapan
            </h4>
          </div>
          <p className="text-xs text-gray-500 mb-6 leading-relaxed">
            Berikan restu, ucapan selamat, dan doa tulus Anda untuk mengiringi langkah baru pernikahan Rian & Amira.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="gb-name" className="block text-xs font-semibold text-gray-600 mb-1">
                Nama Pengirim
              </label>
              <input
                id="gb-name"
                type="text"
                required
                placeholder="Masukkan nama Anda"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-white/60 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-wedding-rose focus:ring-opacity-40 outline-hidden transition-all shadow-xs"
              />
            </div>

            <div>
              <label htmlFor="gb-relation" className="block text-xs font-semibold text-gray-600 mb-1">
                Hubungan / Relasi
              </label>
              <select
                id="gb-relation"
                value={relationship}
                onChange={(e) => setRelationship(e.target.value as any)}
                className="w-full bg-white/60 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-wedding-rose focus:ring-opacity-40 outline-hidden transition-all shadow-xs"
              >
                <option value="friend">Sahabat / Teman</option>
                <option value="family">Keluarga Besar</option>
                <option value="colleague">Rekan Kerja / Profesi</option>
                <option value="other">Tamu Undangan Umum</option>
              </select>
            </div>

            <div>
              <label htmlFor="gb-msg" className="block text-xs font-semibold text-gray-600 mb-1">
                Doa & Ucapan Terbaik
              </label>
              <textarea
                id="gb-msg"
                required
                rows={4}
                placeholder="Tuliskan ucapan selamat, doa, dan harapan terbaik Anda di sini..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full bg-white/60 border-none rounded-xl px-4 py-2.5 text-sm focus:ring-2 focus:ring-wedding-rose focus:ring-opacity-40 outline-hidden transition-all resize-none shadow-xs"
              ></textarea>
            </div>

            {success && (
              <div className="flex items-center space-x-2 bg-rose-50 border border-rose-200 text-wedding-rose rounded-xl p-4 text-xs">
                <Heart className="w-5 h-5 flex-shrink-0 text-wedding-rose fill-wedding-rose animate-pulse" />
                <span>
                  <strong>Ucapan terkirim!</strong> Terima kasih atas doa restu indah yang Anda berikan.
                </span>
              </div>
            )}

            {errorMsg && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 text-xs">
                {errorMsg}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-wedding-rose text-white py-3 rounded-xl font-semibold text-sm hover:bg-wedding-navy hover:shadow-lg transition-all duration-300 flex items-center justify-center space-x-2 shadow-md disabled:opacity-50 cursor-pointer"
            >
              <span>{loading ? "Mengirim..." : "Kirim Ucapan"}</span>
              {!loading && <Send className="w-4 h-4" />}
            </button>
          </form>
        </div>

        {/* Right Message List */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex justify-between items-center mb-1">
            <h4 className="font-serif text-xl font-bold text-wedding-navy flex items-center space-x-2">
              <MessageSquare className="w-5 h-5 text-wedding-rose" />
              <span>Pesan & Doa Tamu ({messages.length})</span>
            </h4>
          </div>

          <div className="max-h-[500px] overflow-y-auto pr-2 space-y-4 no-scrollbar border-t border-black/5 pt-4">
            {messages.length === 0 ? (
              <div className="text-center py-16 glass-card border border-white/40 rounded-[32px] shadow-sm">
                <Heart className="w-10 h-10 text-rose-300 mx-auto mb-2" />
                <p className="text-xs text-gray-400 italic">
                  Belum ada pesan ucapan. Jadilah yang pertama memberikan doa restu!
                </p>
              </div>
            ) : (
              messages.map((msg) => {
                const badge = getRelationshipBadge(msg.relationship);
                const initials = msg.name
                  .trim()
                  .split(" ")
                  .slice(0, 2)
                  .map((n) => n[0])
                  .join("")
                  .toUpperCase();

                return (
                  <div
                    key={msg.id}
                    className="glass-card-dense border border-white/50 rounded-[24px] p-5 shadow-xs transition-all hover:border-wedding-rose/30 hover:shadow-md"
                  >
                    <div className="flex items-start space-x-3">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs flex-shrink-0 shadow-xs ${getAvatarBgColor(
                          msg.name
                        )}`}
                      >
                        {initials || "?"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between flex-wrap gap-2 mb-1">
                          <h5 className="font-semibold text-sm text-wedding-navy truncate max-w-[150px] sm:max-w-xs">
                            {msg.name}
                          </h5>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[9px] font-semibold border ${badge.style}`}
                          >
                            {badge.label}
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400 mb-2">
                          {new Date(msg.createdAt).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "long",
                            year: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                        <p className="text-xs text-gray-700 leading-relaxed break-words whitespace-pre-line">
                          {msg.message}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
