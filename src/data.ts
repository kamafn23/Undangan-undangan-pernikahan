import { LoveStory, WeddingEvent, GalleryPhoto } from "./types";

export const BRIDE_INFO = {
  fullName: "Amira Jasmine, S.Hum.",
  nickName: "Amira",
  fatherName: "Bapak Dr. H. Ahmad Fauzi",
  motherName: "Ibu Hj. Endang Sulastri",
  instagram: "amira.jasmine",
  photo: "https://images.unsplash.com/photo-1591604466107-ec97de577aff?q=80&w=800&auto=format&fit=crop",
};

export const GROOM_INFO = {
  fullName: "Ahmad Rian Saputra, S.T.",
  nickName: "Rian",
  fatherName: "Bapak Ir. Hermawan Saputra",
  motherName: "Ibu Dra. Siti Aminah",
  instagram: "rian.saputra",
  photo: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
};

export const LOVE_STORIES: LoveStory[] = [
  {
    id: "story_1",
    year: "2021",
    title: "Pertemuan Pertama",
    description: "Kami pertama kali bertemu dalam sebuah seminar kebudayaan di Universitas. Percakapan singkat yang tidak disengaja di perpustakaan menjadi awal dari ketertarikan yang mendalam satu sama lain.",
  },
  {
    id: "story_2",
    year: "2023",
    title: "Menjalin Hubungan",
    description: "Setelah dua tahun bersahabat dekat dan saling mendukung dalam karir, kami memantapkan hati untuk melangkah bersama sebagai sepasang kekasih pada tanggal 14 Februari 2023.",
  },
  {
    id: "story_3",
    year: "2025",
    title: "Komitmen Suci (Lamaran)",
    description: "Di hadapan keluarga besar kedua belah pihak, Rian secara resmi melamar Amira. Momen bahagia ini dipenuhi air mata haru dan keyakinan kuat untuk membangun masa depan bersama.",
  },
  {
    id: "story_4",
    year: "2026",
    title: "Pernikahan Impian",
    description: "Langkah ibadah terpanjang kami dimulai hari ini. Kami menyatukan janji suci di hadapan Allah SWT dan berharap restu dari keluarga serta sahabat tercinta.",
  },
];

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: "event_akad",
    title: "Akad Nikah",
    time: "08:00 - 10:00 WIB",
    dateStr: "Sabtu, 10 Oktober 2026",
    locationName: "Masjid Raya Al-Hikmah",
    address: "Jl. Diponegoro No. 45, Citarum, Kec. Bandung Wetan, Kota Bandung, Jawa Barat 40115",
    googleMapsLink: "https://maps.google.com/maps?q=Masjid+Raya+Al-Hikmah+Bandung&t=&z=13&ie=UTF8&iwloc=&output=embed",
    iframeEmbedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.916174780282!2d107.6186981!3d-6.9006478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e64dc3e8a4bb%3A0xf657c9a62ba38f08!2sMasjid%20Pusdai!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid",
  },
  {
    id: "event_resepsi",
    title: "Resepsi Pernikahan",
    time: "11:00 - 15:00 WIB",
    dateStr: "Sabtu, 10 Oktober 2026",
    locationName: "Gedung Bale Asri Pusdai",
    address: "Jl. Diponegoro No. 63, Cihaur Geulis, Kec. Cibeunying Kaler, Kota Bandung, Jawa Barat 40122",
    googleMapsLink: "https://maps.google.com/maps?q=Pusdai+Bandung&t=&z=13&ie=UTF8&iwloc=&output=embed",
    iframeEmbedSrc: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.916174780282!2d107.6186981!3d-6.9006478!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e64dc3e8a4bb%3A0xf657c9a62ba38f08!2sMasjid%20Pusdai!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "photo_1",
    url: "https://images.unsplash.com/photo-1583939003579-730e3918a45a?q=80&w=800&auto=format&fit=crop",
    caption: "Kehangatan Cinta Menjelang Hari Bahagia",
    category: "prewedding",
  },
  {
    id: "photo_2",
    url: "https://images.unsplash.com/photo-1519741497674-611481863552?q=80&w=800&auto=format&fit=crop",
    caption: "Dekorasi Cantik yang Menghiasi Janji Suci",
    category: "ceremony",
  },
  {
    id: "photo_3",
    url: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?q=80&w=800&auto=format&fit=crop",
    caption: "Simbol Ikatan Cinta Abadi",
    category: "ceremony",
  },
  {
    id: "photo_4",
    url: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?q=80&w=800&auto=format&fit=crop",
    caption: "Kemeriahan Resepsi Bersama Keluarga",
    category: "reception",
  },
  {
    id: "photo_5",
    url: "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?q=80&w=800&auto=format&fit=crop",
    caption: "Tatap Mesra Langkah Bersama",
    category: "prewedding",
  },
  {
    id: "photo_6",
    url: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
    caption: "Berbagi Senyuman dan Kebahagiaan",
    category: "reception",
  },
];
