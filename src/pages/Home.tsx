export default function Home() {
  const services = [
    {
      icon: "🧺",
      title: "Laundry Kiloan",
      desc: "Cuci dan setrika pakaian harian dengan hasil bersih, wangi, dan rapi.",
    },
    {
      icon: "👔",
      title: "Laundry Satuan",
      desc: "Cocok untuk jas, kemeja, kebaya, jaket, dan pakaian khusus lainnya.",
    },
    {
      icon: "👟",
      title: "Cuci Sepatu",
      desc: "Perawatan sepatu agar kembali bersih dan nyaman digunakan.",
    },
    {
      icon: "🧼",
      title: "Setrika Saja",
      desc: "Pakaian sudah dicuci? Kami bantu setrika agar rapi siap pakai.",
    },
  ]

  const prices = [
    {
      name: "Reguler",
      price: "Rp7.000/kg",
      time: "Selesai 2 hari",
      benefits: ["Cuci", "Setrika", "Pewangi"],
    },
    {
      name: "Express",
      price: "Rp12.000/kg",
      time: "Selesai 1 hari",
      benefits: ["Prioritas cepat", "Cuci", "Setrika"],
    },
    {
      name: "Setrika Saja",
      price: "Rp5.000/kg",
      time: "Selesai 1 hari",
      benefits: ["Setrika rapi", "Packing", "Siap pakai"],
    },
  ]

  const testimonials = [
    {
      name: "Rina",
      text: "Hasil cucinya bersih dan wangi. Cocok banget buat mahasiswa yang sibuk.",
    },
    {
      name: "Dimas",
      text: "Pelayanannya cepat, pakaian juga rapi. Harganya masih terjangkau.",
    },
    {
      name: "Salsa",
      text: "Suka karena bisa antar jemput. Jadi nggak perlu repot keluar rumah.",
    },
  ]

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Navbar */}
      <nav className="fixed left-0 top-0 z-50 w-full border-b bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-sky-600">
            FreshWash
          </h1>

          <div className="hidden gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#home" className="hover:text-sky-600">Home</a>
            <a href="#layanan" className="hover:text-sky-600">Layanan</a>
            <a href="#harga" className="hover:text-sky-600">Harga</a>
            <a href="#kontak" className="hover:text-sky-600">Kontak</a>
          </div>

          <a
            href="#kontak"
            className="rounded-full bg-sky-500 px-5 py-2 text-sm font-semibold text-white shadow hover:bg-sky-600"
          >
            Pesan Laundry
          </a>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="home"
        className="mx-auto grid max-w-7xl items-center gap-10 px-6 pb-20 pt-32 md:grid-cols-2"
      >
        <div>
          <div className="mb-5 inline-block rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-700">
            Antar Jemput Tersedia
          </div>

          <h2 className="mb-6 text-4xl font-bold leading-tight text-slate-900 md:text-6xl">
            Laundry Bersih, Wangi, dan Siap Pakai
          </h2>

          <p className="mb-8 text-lg leading-relaxed text-slate-600">
            FreshWash Laundry membantu mencuci, mengeringkan, dan menyetrika
            pakaian Anda dengan cepat, rapi, dan terpercaya.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#kontak"
              className="rounded-full bg-sky-500 px-7 py-3 font-semibold text-white shadow hover:bg-sky-600"
            >
              Pesan Sekarang
            </a>
            <a
              href="#harga"
              className="rounded-full border border-sky-500 px-7 py-3 font-semibold text-sky-600 hover:bg-sky-50"
            >
              Lihat Harga
            </a>
          </div>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-sky-100 to-white p-8 shadow-lg">
          <div className="flex aspect-square items-center justify-center rounded-3xl bg-white text-8xl shadow-inner">
            🧺
          </div>
        </div>
      </section>

      {/* Statistik */}
      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-20 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-6 text-center shadow">
          <h3 className="text-3xl font-bold text-sky-600">500+</h3>
          <p className="mt-2 text-slate-600">Pelanggan Puas</p>
        </div>

        <div className="rounded-2xl bg-white p-6 text-center shadow">
          <h3 className="text-3xl font-bold text-sky-600">1-2 Hari</h3>
          <p className="mt-2 text-slate-600">Estimasi Pengerjaan</p>
        </div>

        <div className="rounded-2xl bg-white p-6 text-center shadow">
          <h3 className="text-3xl font-bold text-sky-600">Gratis</h3>
          <p className="mt-2 text-slate-600">Antar Jemput Area Tertentu</p>
        </div>
      </section>

      {/* Layanan */}
      <section id="layanan" className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Layanan Kami
          </h2>
          <p className="mt-3 text-slate-600">
            Pilih layanan sesuai kebutuhan laundry Anda.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-2xl bg-white p-6 shadow transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 text-4xl">{service.icon}</div>
              <h3 className="mb-3 text-xl font-bold">{service.title}</h3>
              <p className="mb-5 text-sm leading-relaxed text-slate-600">
                {service.desc}
              </p>
              <button className="text-sm font-semibold text-sky-600 hover:text-sky-700">
                Pilih Layanan →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Harga */}
      <section id="harga" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Paket Harga
            </h2>
            <p className="mt-3 text-slate-600">
              Harga transparan dan mudah dipilih.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {prices.map((item) => (
              <div
                key={item.name}
                className="rounded-3xl border border-slate-200 p-8 shadow-sm transition hover:border-sky-400 hover:shadow-lg"
              >
                <h3 className="mb-3 text-2xl font-bold">{item.name}</h3>
                <p className="mb-2 text-3xl font-bold text-sky-600">
                  {item.price}
                </p>
                <p className="mb-6 text-sm text-slate-500">{item.time}</p>

                <ul className="mb-8 space-y-3">
                  {item.benefits.map((benefit) => (
                    <li key={benefit} className="text-slate-600">
                      ✓ {benefit}
                    </li>
                  ))}
                </ul>

                <a
                  href="#kontak"
                  className="block rounded-full bg-sky-500 px-6 py-3 text-center font-semibold text-white hover:bg-sky-600"
                >
                  Pesan Paket
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Cara Kerja */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
            Cara Kerja
          </h2>
          <p className="mt-3 text-slate-600">
            Cukup 4 langkah, pakaian kembali bersih dan rapi.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-4">
          {["Hubungi Kami", "Pakaian Dijemput", "Dicuci & Disetrika", "Dikirim Kembali"].map(
            (step, index) => (
              <div key={step} className="rounded-2xl bg-white p-6 text-center shadow">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-sky-100 font-bold text-sky-600">
                  {index + 1}
                </div>
                <h3 className="font-bold">{step}</h3>
              </div>
            )
          )}
        </div>
      </section>

      {/* Testimoni */}
      <section className="bg-sky-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold text-slate-900 md:text-4xl">
              Kata Pelanggan
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((item) => (
              <div key={item.name} className="rounded-2xl bg-white p-6 shadow">
                <p className="mb-5 text-slate-600">"{item.text}"</p>
                <h4 className="font-bold text-sky-600">{item.name}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kontak */}
      <section id="kontak" className="mx-auto max-w-7xl px-6 py-20">
        <div className="rounded-3xl bg-sky-600 p-10 text-center text-white md:p-16">
          <h2 className="mb-4 text-3xl font-bold md:text-4xl">
            Tidak sempat mencuci? Biar kami yang urus.
          </h2>
          <p className="mb-8 text-sky-100">
            Hubungi kami sekarang untuk pemesanan laundry cepat dan praktis.
          </p>

          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            className="inline-block rounded-full bg-white px-8 py-3 font-semibold text-sky-600 hover:bg-sky-50"
          >
            Hubungi via WhatsApp
          </a>

          <div className="mt-8 text-sm text-sky-100">
            <p>Jl. Melati No. 10, Jakarta</p>
            <p>Buka setiap hari, 08.00 - 21.00</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-white py-6 text-center text-sm text-slate-500">
        © 2026 FreshWash Laundry. All rights reserved.
      </footer>
    </div>
  )
}