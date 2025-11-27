'use client';

import Image from "next/image";
import { useState } from "react";

const stats = [
  { label: "Lapangan Padel siap main", value: "5" },
  { label: "Jam favorit / hari", value: "38" },
  { label: "Tim maintenance", value: "24/7" },
];

const bookingSteps = [
  {
    step: "01",
    title: "Pilih lapangan",
    description:
      "Sorot tipe lapangan Padel, kapasitas pemain, serta suasana yang kamu mau. Sistem kami menampilkan stok real-time.",
    detail: "Ikon hijau tua menandakan prime time yang masih tersedia.",
  },
  {
    step: "02",
    title: "Set jam & layanan",
    description:
      "Kunci jam bermain, tambahkan coach Padel, bola pertandingan, atau paket minuman sesuai kebutuhan rally.",
    detail: "Semua add-on langsung dihitung dalam invoice transparan.",
  },
  {
    step: "03",
    title: "Terima QR akses",
    description:
      "Begitu pembayaran selesai, QR akses lapangan Padel terkirim ke WhatsApp dan email tim kamu.",
    detail: "Captain standby memastikan net, kaca, dan permukaan siap.",
  },
];

const courtTypes = [
  {
    name: "Skyline Panoramic Padel",
    tag: "Langit terbuka",
    surface: "Synthetic grass + silica",
    hours: "06.00 - 22.00",
    detail:
      "Fasilitas hydration canopy, kipas angin industri, dan seating 20 pax untuk keluarga. Cocok untuk sunrise rally dan fun match.",
    image: "/courts/paddle-court-skyline.svg",
    alt: "Lapangan Skyline Panoramic Padel",
    pricing: {
      happy: "Happy hour 06.00-16.00 - IDR 240K",
      normal: "Normal hour 16.00-22.00 - IDR 320K",
    },
  },
  {
    name: "Indoor Hybrid Padel",
    tag: "All weather",
    surface: "Carpet pro Padel",
    hours: "08.00 - 23.00",
    detail:
      "AC sentral 18C, pemanas raket, serta rak gear kering menjaga performa saat siang terik. Favorit corporate league.",
    image: "/courts/paddle-court-indoor.svg",
    alt: "Lapangan Indoor Hybrid Padel",
    pricing: {
      happy: "Happy hour 07.00-15.00 - IDR 260K",
      normal: "Normal hour 15.00-23.00 - IDR 360K",
    },
  },
  {
    name: "Glass Court Padel Pro",
    tag: "Tournament grade",
    surface: "WPT glass certified",
    hours: "07.00 - 00.00",
    detail:
      "Panel kaca 12 mm berlapis nano coat, kamera tracking, dan kursi wasit tinggi untuk scrimmage kompetitif.",
    image: "/courts/paddle-court-glass.svg",
    alt: "Lapangan Glass Court Padel Pro",
    pricing: {
      happy: "Happy hour 07.00-17.00 - IDR 320K",
      normal: "Normal hour 17.00-00.00 - IDR 420K",
    },
  },
  {
    name: "Eco Breeze Semi Indoor",
    tag: "Ventilasi alami",
    surface: "Porous turf Padel",
    hours: "07.00 - 22.00",
    detail:
      "Atap membrane dengan skylight diffuse, kipas misting, serta sound system untuk latihan tim.",
    image: "/courts/paddle-court-eco.svg",
    alt: "Lapangan Eco Breeze Semi Indoor",
    pricing: {
      happy: "Happy hour 07.00-16.00 - IDR 220K",
      normal: "Normal hour 16.00-22.00 - IDR 300K",
    },
  },
  {
    name: "Elite Coaching Dome",
    tag: "Fokus latihan",
    surface: "Shockpad + sand mix",
    hours: "09.00 - 23.00",
    detail:
      "Ruang analisis mini, papan strategi, dan konektor video langsung ke lounge coach. Ideal untuk clinic atlet.",
    image: "/courts/paddle-court-dome.svg",
    alt: "Lapangan Elite Coaching Dome",
    pricing: {
      happy: "Happy hour 09.00-17.00 - IDR 350K",
      normal: "Normal hour 17.00-23.00 - IDR 450K",
    },
  },
];

const courtSpecs = [
  {
    title: "Dimensi resmi",
    metric: "20 m x 10 m",
    description:
      "Garis baseline, service line, dan zona no-volley mengikuti standar Federacion Internacional de Padel sehingga strategi atlet tidak perlu penyesuaian.",
  },
  {
    title: "Net & tinggi kaca",
    metric: "Net 0,88 m / Kaca 3 m",
    description:
      "Net fiber premium dengan tension checker, panel kaca tempered 12 mm tanpa distorsi visual untuk smash dan bandeja yang presisi.",
  },
  {
    title: "Permukaan & pantulan",
    metric: "Silica mix 12 mm",
    description:
      "Lapisan sintetis berpola silang menjaga pantulan bola Padel tetap konsisten bahkan saat hujan ringan, lengkap dengan draining channel.",
  },
  {
    title: "Pencahayaan & sensor",
    metric: "LED 500 lux",
    description:
      "Lampu putih netral + sensor lux memastikan visibilitas bola tinggi. Kamera rally opsional untuk analisis permainan atlet.",
  },
  {
    title: "Fasilitas atlet",
    metric: "Bench pendingin",
    description:
      "Setiap lapangan punya hydration corner, raket rack, handuk pending, dan colokan daya untuk tracker performa.",
  },
];

const slots = [
  {
    title: "Sunrise Padel",
    time: "06.00 - 08.00",
    mood: "Energi pagi",
    price: "IDR 280K",
    status: "Sisa 1 lapangan",
    fill: 90,
  },
  {
    title: "Lunch Padel Dash",
    time: "12.00 - 13.30",
    mood: "Break di tengah hari",
    price: "IDR 230K",
    status: "Masih 4 slot",
    fill: 60,
  },
  {
    title: "Prime Time Padel",
    time: "19.00 - 21.00",
    mood: "Lampu stadion",
    price: "IDR 340K",
    status: "Favorit komunitas",
    fill: 95,
  },
];

const perks = [
  {
    title: "Briefing Padel",
    description:
      "Setiap booking mendapat briefing singkat mengenai etiquette Padel dan update permukaan lapangan.",
  },
  {
    title: "Captain Padel",
    description:
      "Captain siap mengatur turnamen mini, menyiapkan wasit, hingga mencarikan sparing partner Padel selevel.",
  },
  {
    title: "Rewards Padel",
    description:
      "Rally points bisa ditukar dengan upgrade lapangan, diskon coach Padel, atau merchandise resmi.",
  },
];

const navLinks = [
  { label: "Booking Padel", href: "#booking" },
  { label: "Tipe Lapangan", href: "#tipe-lapangan" },
  { label: "Detail Lapangan", href: "#detail-lapangan" },
  { label: "Fasilitas GOR", href: "#fasilitas" },
  { label: "Jam Lapangan", href: "#jam" },
  { label: "Club Padel", href: "#club" },
];

const heroHighlights = [
  {
    title: "Kurasi lapangan Padel",
    description: "Setiap venue kami audit net, pencahayaan, dan pantulan kaca tiap minggu.",
  },
  {
    title: "Slot favorit komunitas",
    description: "Sunrise, lunch dash, sampai prime time malam selalu tampil dengan status terbaru.",
  },
  {
    title: "Support coach Padel",
    description: "Coach tersertifikasi siap dipesan bersamaan dengan slot lapangan.",
  },
];

const heroSummary = [
  { label: "Lapangan Padel aktif", value: stats[0].value },
  { label: "Varian lapangan", value: `${courtTypes.length} tipe` },
  { label: "Jam operasional", value: "06.00 - 00.00" },
];

const gorFacilities = [
  {
    title: "Kantin energi",
    detail: "Menu sehat, kopi, dan buah segar tersedia sepanjang hari agar pemain tetap bertenaga.",
    image: "/facilities/facility-cafe.svg",
    alt: "Kantin energi lapangan Padel",
  },
  {
    title: "5 kamar mandi bersih",
    detail: "Setiap kamar mandi dilengkapi shower air panas dan gantungan raket anti karat.",
    image: "/facilities/facility-bathroom.svg",
    alt: "Kamar mandi bersih GOR Padel",
  },
  {
    title: "5 ruang ganti",
    detail: "Locker digital dan bangku empuk untuk tim pria maupun wanita sebelum masuk lapangan.",
    image: "/facilities/facility-lounge.svg",
    alt: "Ruang ganti lapangan Padel",
  },
  {
    title: "Lounge & open space",
    detail: "Area santai ber-AC dengan sofa modular, wifi cepat, dan open space untuk stretching.",
    image: "/facilities/facility-lounge.svg",
    alt: "Lounge GOR Padel",
  },
  {
    title: "Baby station",
    detail: "Sudut khusus dengan meja ganti, kursi nyaman, dan dispenser air hangat bagi keluarga atlet.",
    image: "/facilities/facility-baby.svg",
    alt: "Baby station di GOR Padel",
  },
  {
    title: "AC sentral",
    detail: "Seluruh GOR memakai AC sentral dan tambahan kipas industri sehingga udara tetap segar.",
    image: "/facilities/facility-ac.svg",
    alt: "Sistem AC sentral di GOR Padel",
  },
  {
    title: "Parkir mobil & motor",
    detail: "Area parkir luas dengan petugas 24/7, garis marka jelas, dan akses drop-off bus tim.",
    image: "/facilities/facility-parking.svg",
    alt: "Area parkir luas di GOR Padel",
  },
];

const whatsappLink =
  "https://wa.me/628129991234?text=Halo%20Captain%20Padel,%20saya%20ingin%20booking%20lapangan.";


export default function Home() {
  const [activeCourt, setActiveCourt] = useState<(typeof courtTypes)[number] | null>(null);
  const [activeFacility, setActiveFacility] = useState<(typeof gorFacilities)[number] | null>(null);

  return (
    <main className="min-h-screen bg-[#F4F9EF] pb-20 pt-10 text-[#0F1B14]">
      <div className="flex w-full flex-col gap-16 px-5 sm:px-10 lg:px-16 xl:px-24">
        <header
          id="hero"
          className="relative isolate flex w-full min-h-[90vh] flex-col gap-10 overflow-hidden rounded-[60px] border border-[#E0F0D3] bg-gradient-to-br from-[#F9FFEE] via-[#F3FBD9] to-white p-8 shadow-[0_60px_160px_rgba(94,140,82,0.18)] sm:p-12 hero-aurora"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-80"
            style={{
              background:
                "radial-gradient(circle at 15% 15%, rgba(161,185,134,0.35), transparent 45%), radial-gradient(circle at 80% 0%, rgba(94,140,82,0.27), transparent 40%)",
            }}
            aria-hidden="true"
          />
          <nav className="relative z-20 flex flex-col gap-4 rounded-[32px] border border-white/70 bg-white/70 px-6 py-4 backdrop-blur md:flex-row md:items-center md:justify-between">
            <a href="#hero" className="flex items-center gap-3 text-[#0F1B14]">
              <span className="rounded-full bg-[#5E8C52] px-3 py-1 text-xs font-bold uppercase tracking-[0.5em] text-white">
                ayo
              </span>
              <div className="leading-tight">
                <p className="text-lg font-semibold">AyoPadel</p>
                <p className="text-xs uppercase tracking-[0.35em] text-[#5E8C52]">lapangan Padel</p>
              </div>
            </a>
            <div className="hidden gap-6 text-[0.75rem] font-semibold uppercase tracking-[0.4em] text-[#4F6A4C] lg:flex">
              {navLinks.map((link) => (
                <a key={link.href} href={link.href} className="transition hover:text-[#0F2617]">
                  {link.label}
                </a>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button className="rounded-full border border-[#5E8C52] px-5 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.35em] text-[#4F6A4C] transition hover:bg-[#F1F8EB]">
                Masuk member Padel
              </button>
              <button className="rounded-full bg-[#5E8C52] px-5 py-2 text-[0.75rem] font-semibold uppercase tracking-[0.35em] text-white shadow-lg shadow-[#5E8C52]/40">
                Booking lapangan
              </button>
            </div>
          </nav>

          <div className="relative z-10 grid gap-16 lg:grid-cols-[1.1fr,0.9fr] lg:items-center">
            <div className="space-y-8">
              <div className="space-y-5">
                <p className="inline-flex items-center gap-2 rounded-full bg-white/85 px-4 py-2 text-sm font-semibold text-[#5E8C52] shadow-sm">
                  <span className="h-2 w-2 rounded-full bg-[#A1B986]" aria-hidden="true" />
                  Booking lapangan Padel resmi
                </p>
                <h1 className="text-[2.7rem] font-semibold leading-tight text-[#0F2617] sm:text-[3rem]">
                  Semua tipe lapangan Padel dan jam favorit.
                </h1>
                <p className="text-lg leading-relaxed text-[#344633]">
                  Dari headline, tombol aksi, ringkasan angka, sampai highlight fitur kami susun berurutan supaya siapa pun langsung paham cara booking lapangan Padel.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <button className="rounded-full bg-[#5E8C52] px-8 py-3 text-base font-semibold text-white shadow-xl shadow-[#5E8C52]/40 transition-transform hover:-translate-y-0.5">
                  Booking lapangan Padel
                </button>
                <button className="rounded-full border border-[#5E8C52] bg-white px-8 py-3 text-base font-semibold text-[#5E8C52] transition hover:bg-[#F2F8EC]">
                  Jelajahi tipe lapangan
                </button>
              </div>
              <div className="grid gap-3 sm:grid-cols-3">
                {heroSummary.map((item, index) => (
                  <div
                    key={item.label}
                    className="animate-fade-up rounded-2xl border border-[#E4F0D9] bg-white/85 p-4 text-center shadow-sm"
                    style={{ animationDelay: `${index * 0.08}s` }}
                  >
                    <p className="text-3xl font-semibold text-[#0F2617]">{item.value}</p>
                    <p className="text-xs uppercase tracking-[0.3em] text-[#6B7F60]">{item.label}</p>
                  </div>
                ))}
              </div>
              <div className="animate-fade-up space-y-3 rounded-3xl border border-[#E4F0D9] bg-white/90 p-6 shadow-[0_20px_60px_rgba(161,185,134,0.25)]">
                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[#5E8C52]">
                  Highlight pengalaman Padel
                </p>
                <ul className="space-y-2 text-sm text-[#2F442E]">
                  {heroHighlights.map((highlight) => (
                    <li key={highlight.title} className="flex items-start gap-3">
                      <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[#5E8C52]" aria-hidden="true" />
                      <div>
                        <p className="font-semibold text-[#0F2617]">{highlight.title}</p>
                        <p>{highlight.description}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-6 rounded-[40px] border border-white/70 bg-white/75 p-6 shadow-[0_40px_120px_rgba(94,140,82,0.22)] backdrop-blur">
              <section className="animate-fade-up overflow-hidden rounded-3xl border border-[#E4F0D9] bg-white" style={{ animationDelay: "0.1s" }}>
                <Image
                  src="/paddle-court.svg"
                  alt="Ilustrasi lapangan Padel cerah"
                  width={640}
                  height={400}
                  className="h-auto w-full object-cover"
                  priority
                />
                <div className="px-5 pb-5 pt-4 text-sm text-[#2F442E]">
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#5E8C52]">visual lapangan Padel</p>
                  <p>Ilustrasi layout lapangan lengkap dengan garis servis, kaca 3 m, dan nuansa cahaya terang sehingga atlet langsung mendapat gambaran venue.</p>
                </div>
              </section>
              <section className="animate-fade-up rounded-3xl bg-gradient-to-br from-[#5E8C52] via-[#6F9D60] to-[#A1B986] p-5 text-white shadow-[0_25px_70px_rgba(94,140,82,0.3)]" style={{ animationDelay: "0.2s" }}>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/80">slot Padel terdekat</p>
                <p className="mt-2 text-xl font-semibold">{slots[0].title}</p>
                <p className="text-sm text-white/80">{slots[0].time}</p>
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span>{slots[0].status}</span>
                  <span className="rounded-full bg-white/20 px-3 py-1 font-semibold">{slots[0].price}</span>
                </div>
              </section>
              <section className="animate-fade-up rounded-3xl border border-[#E4F0D9] bg-white p-5" style={{ animationDelay: "0.3s" }}>
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#5E8C52]">
                    Jam Padel populer
                  </p>
                  <span className="text-xs text-[#6B7F60]">Realtime</span>
                </div>
                <div className="mt-4 space-y-3">
                  {slots.slice(1).map((slot) => (
                    <div key={slot.title} className="rounded-2xl bg-[#F7FCEB] p-3">
                      <p className="text-sm font-semibold text-[#132818]">{slot.title}</p>
                      <p className="text-xs text-[#3C5238]">{slot.time}</p>
                      <p className="text-xs text-[#3C5238]">{slot.status}</p>
                    </div>
                  ))}
                </div>
              </section>
              <section className="animate-fade-up rounded-3xl border border-[#E4F0D9] bg-white p-5" style={{ animationDelay: "0.4s" }}>
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#5E8C52]">Tipe lapangan Padel</p>
                <div className="mt-4 space-y-3">
                  {courtTypes.slice(0, 2).map((court) => (
                    <div key={court.name} className="rounded-2xl bg-[#F7FCEB] p-3">
                      <p className="text-sm font-semibold text-[#132818]">{court.name}</p>
                      <p className="text-xs text-[#3C5238]">Permukaan: {court.surface}</p>
                      <p className="text-xs text-[#3C5238]">Jam: {court.hours}</p>
                    </div>
                  ))}
                  <button className="w-full rounded-full border border-dashed border-[#A1B986] px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-[#5E8C52]">
                    Lihat semua lapangan Padel
                  </button>
                </div>
              </section>
            </div>
          </div>
        </header>

        <section
          id="booking"
          className="relative w-full overflow-hidden rounded-[40px] border border-[#E5F1D7] bg-white/95 p-8 shadow-[0_40px_120px_rgba(94,140,82,0.2)] sm:p-12"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 20% 20%, rgba(161,185,134,0.3), transparent 45%), radial-gradient(circle at 80% 0%, rgba(94,140,82,0.25), transparent 40%)",
            }}
            aria-hidden="true"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.1fr,0.9fr]">
            <div className="flex flex-col gap-6">
              <p className="text-xs font-semibold uppercase tracking-[0.5em] text-[#5E8C52]">
                booking lapangan Padel
              </p>
              <h2 className="text-4xl font-semibold leading-tight text-[#0F2617] sm:text-5xl">
                Alur booking Padel di AyoPadel selalu 3 langkah.
              </h2>
              <p className="text-base text-[#385438] sm:text-lg">
                Tanpa chat panjang, semua syarat lapangan Padel, add-on coach, serta kebutuhan corporate tersaji jelas.
              </p>
              <div className="flex flex-wrap gap-4">
                <button className="rounded-full bg-[#5E8C52] px-7 py-3 text-sm font-semibold uppercase tracking-wide text-white shadow-xl shadow-[#5E8C52]/40 transition-transform hover:-translate-y-0.5">
                  Mulai booking Padel
                </button>
                <button className="rounded-full border border-[#5E8C52] bg-white px-7 py-3 text-sm font-semibold uppercase tracking-wide text-[#5E8C52] transition hover:bg-[#F2F8EC]">
                  Hubungi captain Padel
                </button>
              </div>
              <div className="space-y-6">
                {bookingSteps.map((step, index) => (
                  <div
                    key={step.title}
                    className="animate-fade-up rounded-3xl border border-[#ECF4E0] bg-white/85 p-5 shadow-sm"
                    style={{ animationDelay: `${index * 0.08 + 0.1}s` }}
                  >
                    <div className="flex items-center gap-4">
                      <span className="text-sm font-semibold uppercase tracking-[0.4em] text-[#A1B986]">
                        {step.step}
                      </span>
                      <p className="text-xl font-semibold text-[#132818]">{step.title}</p>
                    </div>
                    <p className="mt-2 text-sm text-[#3C5238]">{step.description}</p>
                    <p className="mt-2 text-xs uppercase tracking-[0.35em] text-[#6B7F60]">{step.detail}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[32px] bg-gradient-to-br from-[#5E8C52] via-[#6F9D60] to-[#A1B986] p-6 text-white shadow-[0_25px_80px_rgba(94,140,82,0.45)]">
              <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.4em] text-white/80">
                <span>live slots Padel</span>
                <span>minggu ini</span>
              </div>
              <div className="mt-6 space-y-4">
                {slots.slice(0, 2).map((slot) => (
                  <div key={slot.title} className="rounded-2xl bg-white/15 p-4">
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-xs uppercase tracking-[0.4em] text-white/70">{slot.mood}</p>
                        <p className="text-xl font-semibold">{slot.title}</p>
                      </div>
                      <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
                        {slot.price}
                      </span>
                    </div>
                    <p className="mt-2 text-sm text-white/80">{slot.time}</p>
                    <p className="text-sm font-medium">{slot.status}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 rounded-2xl bg-white/20 p-5">
                <p className="text-sm uppercase tracking-[0.4em] text-white/80">membership Padel cerah</p>
                <p className="mt-2 text-xl font-semibold">Diskon 20% untuk paket 4 sesi / bulan.</p>
                <p className="text-sm text-white/80">Bonus evaluasi teknik Padel bersama coach pilihanmu.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="tipe-lapangan" className="w-full space-y-6">
          <div className="text-center md:text-left">
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#5E8C52]">
              tipe lapangan Padel
            </p>
            <h2 className="mt-2 text-3xl font-semibold text-[#102417]">
              Sesuaikan vibe lapangan Padel dengan timmu.
            </h2>
            <p className="text-base text-[#3A5138]">
              Setiap tipe punya karakter pantulan berbeda, lengkap dengan jam operasional supaya jadwal latihan makin efektif.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {courtTypes.map((court, index) => (
              <button
                type="button"
                key={court.name}
                onClick={() => setActiveCourt(court)}
                className="group w-full animate-fade-up rounded-[32px] border border-[#E4F0D9] bg-white text-left shadow-[0_25px_60px_rgba(161,185,134,0.25)] transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E8C52]"
                style={{ animationDelay: `${index * 0.1 + 0.1}s` }}
              >
                <div className="overflow-hidden rounded-t-[32px]">
                  <Image
                    src={court.image}
                    alt={court.alt}
                    width={480}
                    height={280}
                    className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="space-y-2 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#A1B986]">
                    {court.tag}
                  </p>
                  <h3 className="text-2xl font-semibold text-[#132818]">{court.name}</h3>
                  <p className="text-sm text-[#3C5238]">Permukaan Padel: {court.surface}</p>
                  <p className="text-sm text-[#3C5238]">Jam operasional: {court.hours}</p>
                  <p className="text-sm leading-relaxed text-[#3C5238]">{court.detail}</p>
                  <div className="rounded-2xl border border-[#E6F2DD] bg-[#F7FCEB] p-3 text-xs text-[#2F442E]">
                    <p className="font-semibold">Happy hour</p>
                    <p>{court.pricing.happy}</p>
                    <p className="mt-2 font-semibold">Normal hour</p>
                    <p>{court.pricing.normal}</p>
                  </div>
                  <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#5E8C52]">lihat detail</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section
          id="detail-lapangan"
          className="w-full rounded-[40px] border border-[#E3EFD9] bg-white p-8 shadow-[0_35px_110px_rgba(94,140,82,0.18)] sm:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-[0.9fr,1.1fr]">
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#5E8C52]">
                detail lapangan Padel
              </p>
              <h2 className="text-3xl font-semibold text-[#102417]">
                Data teknis lapangan Padel yang dibutuhkan atlet.
              </h2>
              <p className="text-base text-[#3A5138]">
                Kami sertakan ukuran, tinggi net, spesifikasi permukaan hingga pencahayaan supaya pelatih bisa mempersiapkan drill dengan akurat sebelum tiba di venue.
              </p>
              <div className="rounded-3xl border border-[#E4F0D9] bg-[#F8FCEF] p-5 text-sm text-[#2E422E]">
                <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#5E8C52]">catatan captain</p>
                <p className="mt-2">
                  Maintenance tim melakukan pengecekan net tension, kaca, dan kebersihan permukaan dua kali sehari agar standar federasi Padel selalu terjaga.
                </p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {courtSpecs.map((spec) => (
                <div
                  key={spec.title}
                  className="rounded-3xl border border-[#E6F2DD] bg-white/90 p-5 shadow-[0_15px_45px_rgba(161,185,134,0.2)]"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#A1B986]">{spec.title}</p>
                  <p className="mt-2 text-xl font-semibold text-[#132818]">{spec.metric}</p>
                  <p className="text-sm text-[#3C5238]">{spec.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="fasilitas"
          className="w-full rounded-[40px] border border-[#E5F1D7] bg-white p-8 shadow-[0_35px_100px_rgba(94,140,82,0.18)] sm:p-12"
        >
          <div className="space-y-6">
            <div className="text-center md:text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#5E8C52]">fasilitas gor</p>
              <h2 className="mt-2 text-3xl font-semibold text-[#102417]">
                GOR nyaman dengan fasilitas lengkap untuk tim Padel.
              </h2>
              <p className="text-base text-[#3A5138]">
                Kantin, 5 kamar mandi, 5 ruang ganti, lounge ber-AC, baby station, open space, parkir luas, serta sistem pendingin menyeluruh kami jelaskan agar tim tahu apa yang tersedia.
              </p>
            </div>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {gorFacilities.map((facility, index) => (
                <button
                  type="button"
                  key={facility.title}
                  onClick={() => setActiveFacility(facility)}
                  className="group w-full overflow-hidden rounded-3xl border border-[#E6F2DD] bg-[#F9FDF0] text-left text-[#2E422E] shadow-[0_15px_45px_rgba(161,185,134,0.2)] transition hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5E8C52] animate-fade-up"
                style={{ animationDelay: `${index * 0.08 + 0.15}s` }}
                >
                  <Image
                    src={facility.image}
                    alt={facility.alt}
                    width={480}
                    height={260}
                    className="h-auto w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="space-y-2 p-5">
                    <p className="text-sm font-semibold text-[#0F2617]">{facility.title}</p>
                    <p className="text-sm">{facility.detail}</p>
                    <span className="text-xs font-semibold uppercase tracking-[0.35em] text-[#5E8C52]">lihat fasilitas</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <section id="jam" className="grid w-full gap-8 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="rounded-[32px] border border-[#E1ECD7] bg-white p-6 shadow-[0_20px_60px_rgba(94,140,82,0.12)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#5E8C52]">jam lapangan Padel</p>
                <h3 className="text-2xl font-semibold text-[#132818]">Slot Padel terpopuler minggu ini.</h3>
              </div>
              <span className="rounded-full bg-[#F0F7EA] px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-[#5E8C52]">
                realtime update
              </span>
            </div>
            <div className="mt-6 space-y-4">
              {slots.map((slot) => (
                <div
                  key={`${slot.title}-${slot.time}`}
                  className="rounded-3xl border border-[#E6F1DB] bg-gradient-to-br from-white to-[#F8FCEF] p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#A1B986]">
                        {slot.mood}
                      </p>
                      <p className="text-xl font-semibold text-[#132818]">{slot.title}</p>
                      <p className="text-sm text-[#40593C]">{slot.time}</p>
                    </div>
                    <span className="rounded-full bg-white px-4 py-1 text-sm font-semibold text-[#5E8C52]">
                      {slot.price}
                    </span>
                  </div>
                  <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-[#3E573B]">
                    <span>{slot.status}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#A1B986]" aria-hidden="true" />
                    <span>Free hydration & bola Padel</span>
                  </div>
                  <div className="mt-4">
                    <div className="h-2 rounded-full bg-[#E0EFD3]">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#5E8C52] to-[#A1B986]"
                        style={{ width: `${slot.fill}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[32px] border border-[#E1ECD7] bg-gradient-to-b from-white to-[#F5FBEF] p-6 shadow-[0_20px_60px_rgba(161,185,134,0.25)]">
            <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#5E8C52]">service Padel highlight</p>
            <h3 className="mt-3 text-2xl font-semibold text-[#132818]">
              Semua dukungan lapangan Padel ada di dashboard.
            </h3>
            <div className="mt-6 space-y-5">
              {perks.map((perk) => (
                <div key={perk.title} className="rounded-2xl border border-[#ECF4E0] bg-white/80 p-4">
                  <p className="text-lg font-semibold text-[#132818]">{perk.title}</p>
                  <p className="text-sm text-[#3C5238]">{perk.description}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 rounded-3xl bg-[#5E8C52] p-6 text-white">
              <p className="text-xs font-semibold uppercase tracking-[0.4em] text-white/70">ready for Padel?</p>
              <p className="mt-2 text-2xl font-semibold">Trial pertama diskon 30%.</p>
              <p className="text-sm text-white/80">
                Gunakan kode CERAH30 saat checkout lapangan Padel dan nikmati towel kit gratis.
              </p>
              <button className="mt-6 rounded-full bg-white/15 px-5 py-2 text-sm font-semibold uppercase tracking-wide">
                Ambil voucher Padel
              </button>
            </div>
          </div>
        </section>

        <section
          id="club"
          className="w-full rounded-[36px] border border-[#DDECD0] bg-gradient-to-r from-[#5E8C52] via-[#7AA868] to-[#A1B986] px-8 py-10 text-white shadow-[0_30px_90px_rgba(94,140,82,0.35)]"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.45em] text-white/80">ayoPadel club</p>
              <h3 className="mt-2 text-3xl font-semibold">Program rutin lapangan Padel untuk timmu.</h3>
              <p className="mt-3 max-w-2xl text-sm text-white/85">
                Kami bantu layout jadwal Padel mingguan, corporate league, hingga sesi private coach. Tinggal sebutkan tujuan timmu, kami siap bantu.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <button className="rounded-full bg-white px-6 py-3 text-sm font-semibold uppercase tracking-wide text-[#4E6D45]">
                Diskusikan paket Padel
              </button>
              <button className="rounded-full border border-white/80 px-6 py-3 text-sm font-semibold uppercase tracking-wide text-white">
                Chat captain Padel
              </button>
            </div>
          </div>
        </section>
      </div>

      {activeCourt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <button
            type="button"
            aria-label="Tutup detail lapangan"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setActiveCourt(null)}
          />
          <div className="modal-panel relative z-10 w-full max-w-3xl overflow-hidden rounded-[36px] bg-white shadow-[0_50px_140px_rgba(15,27,20,0.4)]">
            <div className="grid gap-0 md:grid-cols-[1fr,1fr]">
              <div className="relative">
                <Image
                  src={activeCourt.image}
                  alt={activeCourt.alt}
                  width={640}
                  height={480}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-white/85 px-3 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-[#5E8C52]">
                  {activeCourt.tag}
                </span>
              </div>
              <div className="flex flex-col gap-4 p-6">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#A1B986]">detail lapangan</p>
                  <h3 className="mt-2 text-2xl font-semibold text-[#132818]">{activeCourt.name}</h3>
                  <p className="text-sm text-[#3C5238]">{activeCourt.detail}</p>
                </div>
                <div className="grid gap-2 text-sm text-[#2F442E]">
                  <p>
                    <span className="font-semibold">Permukaan:</span> {activeCourt.surface}
                  </p>
                  <p>
                    <span className="font-semibold">Jam operasional:</span> {activeCourt.hours}
                  </p>
                  <p>
                    <span className="font-semibold">Fasilitas GOR:</span> Kantin / 5 kamar mandi / 5 ruang ganti / Lounge AC / Baby station / Open space / Parkir luas
                  </p>
                </div>
                <div className="rounded-3xl bg-[#F8FCEF] p-4 text-sm text-[#2F442E]">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#5E8C52]">Happy hour</p>
                    <p>{activeCourt.pricing.happy}</p>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#5E8C52]">Normal hour</p>
                    <p>{activeCourt.pricing.normal}</p>
                  </div>
                </div>
                <div className="mt-auto flex flex-wrap gap-3">
                  <button
                    type="button"
                    className="rounded-full bg-[#5E8C52] px-5 py-2 text-sm font-semibold text-white"
                    onClick={() => setActiveCourt(null)}
                  >
                    Tutup detail
                  </button>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[#5E8C52] px-5 py-2 text-sm font-semibold text-[#5E8C52]"
                  >
                    Booking lapangan ini
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {activeFacility && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
          <button
            type="button"
            aria-label="Tutup detail fasilitas"
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setActiveFacility(null)}
          />
          <div className="modal-panel relative z-10 w-full max-w-2xl overflow-hidden rounded-[32px] bg-white shadow-[0_40px_120px_rgba(15,27,20,0.35)]">
            <Image
              src={activeFacility.image}
              alt={activeFacility.alt}
              width={640}
              height={400}
              className="h-auto w-full object-cover"
            />
            <div className="space-y-4 p-6 text-[#2F442E]">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.45em] text-[#5E8C52]">detail fasilitas</p>
                <h3 className="mt-2 text-2xl font-semibold text-[#132818]">{activeFacility.title}</h3>
                <p className="text-sm">{activeFacility.detail}</p>
              </div>
              <p className="text-sm">Fasilitas GOR kami menjaga kenyamanan: kantin sehat, 5 kamar mandi, 5 ruang ganti, lounge ber-AC, baby station, open space, serta pendingin menyeluruh.</p>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  className="rounded-full bg-[#5E8C52] px-5 py-2 text-sm font-semibold text-white"
                  onClick={() => setActiveFacility(null)}
                >
                  Tutup fasilitas
                </button>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-[#5E8C52] px-5 py-2 text-sm font-semibold text-[#5E8C52]"
                >
                  Tanya fasilitas
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 flex items-center gap-3 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white shadow-xl shadow-[#25D366]/40 transition hover:-translate-y-0.5"
        aria-label="Chat WhatsApp Captain Padel"
      >
        <span className="h-3 w-3 rounded-full bg-white" aria-hidden="true" />
        Chat Captain Padel
      </a>
    </main>
  );
}