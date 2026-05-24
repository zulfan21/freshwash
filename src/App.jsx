import { useState, useEffect, useRef, useCallback } from 'react';
import {
  Sparkles, Clock, Truck, Check, ArrowRight, Phone,
  MapPin, Menu, X, ShieldCheck, Star, Quote,
  Instagram, Facebook
} from 'lucide-react';

/* ================================================================
   DATA ARRAYS
   ================================================================ */

const NAV_LINKS = [
  { label: 'Beranda', href: '#beranda' },
  { label: 'Layanan', href: '#layanan' },
  { label: 'Harga', href: '#harga' },
  { label: 'Cara Kerja', href: '#cara-kerja' },
  { label: 'Kontak', href: '#kontak' },
];

const STATS = [
  { icon: Sparkles, number: '500+', label: 'Pelanggan Puas' },
  { icon: Clock, number: '1-2 Hari', label: 'Waktu Pengerjaan' },
  { icon: Truck, number: '100%', label: 'Antar Jemput Tersedia' },
];

const LAYANAN = [
  {
    image: '/images/layanan-kiloan.jpg',
    icon: Sparkles,
    title: 'Laundry Kiloan',
    description: 'Layanan laundry berdasarkan berat. Cocok untuk pakaian sehari-hari: kaos, celana, handuk, sprei, dan lainnya. Harga terjangkau mulai Rp7.000/kg.',
  },
  {
    image: '/images/layanan-satuan.jpg',
    icon: ShieldCheck,
    title: 'Laundry Satuan',
    description: 'Perawatan khusus untuk pakaian berbahan premium seperti jas, gaun, kebaya, dan kemeja sutra. Setiap item ditangani secara individual dengan teknik profesional.',
  },
  {
    image: '/images/layanan-sepatu.jpg',
    icon: Sparkles,
    title: 'Cuci Sepatu',
    description: 'Layanan pencucian sepatu untuk berbagai jenis: sneakers, kulit, kanvas, dan suede. Hasil bersih seperti baru dengan perawatan khusus per material.',
  },
  {
    image: '/images/layanan-setrika.jpg',
    icon: Sparkles,
    title: 'Setrika Saja',
    description: 'Layanan setrika untuk pakaian yang sudah dicuci. Hasil rapi, tanpa kusut, dan siap pakai. Cocok untuk Anda yang sudah mencuci sendiri tapi butuh bantu setrika.',
  },
];

const PAKET = [
  {
    name: 'Reguler',
    price: 'Rp7.000',
    unit: '/kg',
    time: '2 hari',
    popular: false,
    benefits: ['Cuci & Setrika', 'Pewangi Premium', 'Plastik Packing', 'Free Pickup >5kg'],
  },
  {
    name: 'Express',
    price: 'Rp12.000',
    unit: '/kg',
    time: '1 hari',
    popular: true,
    benefits: ['Cuci & Setrika Express', 'Pewangi Premium', 'Plastik Packing', 'Free Pickup >3kg', 'Prioritas Pengerjaan'],
  },
  {
    name: 'Setrika Saja',
    price: 'Rp5.000',
    unit: '/kg',
    time: '1 hari',
    popular: false,
    benefits: ['Setrika Rapi', 'Pewangi Premium', 'Plastik Packing', 'Free Pickup >5kg'],
  },
];

const STEPS = [
  {
    number: '01',
    icon: Phone,
    title: 'Hubungi Kami',
    description: 'Hubungi kami via WhatsApp atau telepon. Ceritakan kebutuhan laundry Anda dan pilih layanan yang diinginkan.',
    image: '/images/cara-kerja-jemput.jpg',
  },
  {
    number: '02',
    icon: Truck,
    title: 'Dijemput Gratis',
    description: 'Kurir kami akan menjemput pakaian Anda sesuai jadwal yang disepakati. Gratis pickup untuk minimal order tertentu.',
    image: '/images/cara-kerja-jemput.jpg',
  },
  {
    number: '03',
    icon: Sparkles,
    title: 'Dicuci & Disetrika',
    description: 'Pakaian dicuci dengan deterjen berkualitas, disetrika rapi, dan diberi pewangi premium untuk hasil maksimal.',
    image: '/images/cara-kerja-proses.jpg',
  },
  {
    number: '04',
    icon: ShieldCheck,
    title: 'Diantar Bersih',
    description: 'Pakaian bersih dan wangi diantar kembali ke alamat Anda. Siap pakai dan rapi di dalam plastik packing.',
    image: '/images/cara-kerja-proses.jpg',
  },
];

const KEUNGGULAN = [
  { icon: Sparkles, title: 'Bersih & Wangi Maksimal', description: 'Deterjen berkualitas dan pewangi premium menjadikan pakaian Anda bersih sempurna dan wangi tahan lama.' },
  { icon: Clock, title: 'Proses Cepat & Tepat Waktu', description: 'Pengerjaan hanya 1-2 hari. Tidak perlu menunggu lama untuk mendapatkan pakaian bersih Anda kembali.' },
  { icon: Check, title: 'Harga Transparan', description: 'Tidak ada biaya tersembunyi. Harga yang tertera adalah harga final yang Anda bayarkan.' },
  { icon: Truck, title: 'Antar Jemput Gratis', description: 'Layanan pickup dan delivery gratis untuk area tertentu dengan minimal order yang berlaku.' },
  { icon: ShieldCheck, title: 'Garansi Kebersihan', description: 'Jika hasil tidak memuaskan, kami siap mencuci ulang pakaian Anda tanpa biaya tambahan.' },
  { icon: Sparkles, title: 'Cocok untuk Semua', description: 'Mahasiswa, keluarga, pekerja kantoran — semua bisa menikmati layanan laundry berkualitas dari FreshWash.' },
];

const TESTIMONI = [
  {
    quote: 'FreshWash itu laundry paling rapi yang pernah saya coba. Pakaian datang bersih, wangi, dan dilipat dengan rapi. Layanan antar jemputnya juga sangat membantu karena saya sibuk kerja. Highly recommended!',
    name: 'Ahmad Surya',
    role: 'Pekerja Kantoran',
    initial: 'AS',
  },
  {
    quote: 'Sebagai mahasiswa, saya butuh laundry yang affordable tapi hasilnya tetap bagus. FreshWash jawabannya! Harga mulai 7 ribu per kg dan pakaian selalu wangi. Setrika-nya juga rapi banget.',
    name: 'Dina Rahmawati',
    role: 'Mahasiswa',
    initial: 'DR',
  },
  {
    quote: 'Saya langganan FreshWash untuk keluarga. Setiap minggu mereka jemput dan antar pakaian kami. Hasilnya konsisten bersih dan wangi. Timnya juga ramah. Sudah 6 bulan langganan dan tidak pernah kecewa.',
    name: 'Budi Prasetyo',
    role: 'Ayah dari 2 Anak',
    initial: 'BP',
  },
];

/* ================================================================
   SCROLL REVEAL COMPONENT
   ================================================================ */

function ScrollReveal({ children, delay = 0, className = '', direction = 'up' }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const transforms = {
    up: 'translateY(40px)',
    right: 'translateX(40px)',
    scale: 'scale(0.95)',
  };

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'none' : transforms[direction] || transforms.up,
        transition: `opacity 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}s, transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ================================================================
   SECTION HEADER COMPONENT
   ================================================================ */

function SectionHeader({ tag, heading, description, centered = false, light = false }) {
  return (
    <div className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}>
      <p className={`text-sm font-semibold uppercase tracking-[0.1em] mb-3 ${light ? 'text-accent-blue' : 'text-accent-blue'}`}>
        {tag}
      </p>
      <h2 className={`font-serif text-3xl md:text-[48px] leading-tight tracking-tight mb-4 ${light ? 'text-white' : 'text-deep-blue'}`}
        style={{ letterSpacing: '-0.02em' }}>
        {heading}
      </h2>
      {description && (
        <p className={`text-base md:text-lg leading-relaxed max-w-[560px] ${centered ? 'mx-auto' : ''} ${light ? 'text-white/70' : 'text-medium-gray'}`}>
          {description}
        </p>
      )}
    </div>
  );
}

/* ================================================================
   NAVBAR COMPONENT
   ================================================================ */

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');

  useEffect(() => {
    const handleScroll = () => {
      const sections = NAV_LINKS.map(link => link.href.replace('#', ''));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(sections[i]);
            break;
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-border-gray">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8 flex items-center justify-between h-[72px]">
        {/* Logo */}
        <a href="#beranda" className="flex items-center gap-1.5">
          <span className="font-serif text-2xl text-deep-blue">FreshWash</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-blue inline-block mt-1"></span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map(link => {
            const sectionId = link.href.replace('#', '');
            const isActive = activeSection === sectionId;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`text-base font-medium transition-opacity duration-200 ${isActive ? 'text-deep-blue opacity-100' : 'text-deep-blue opacity-60 hover:opacity-100'}`}
              >
                {link.label}
                {isActive && <span className="block h-0.5 bg-accent-blue mt-0.5 rounded-full"></span>}
              </a>
            );
          })}
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center px-6 py-2.5 bg-deep-blue text-white text-sm font-semibold rounded-full hover:bg-accent-blue transition-colors duration-300 shadow-[0_2px_12px_rgba(0,174,239,0.25)]"
          >
            Pesan Laundry
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden text-deep-blue p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden bg-white border-b border-border-gray overflow-hidden transition-all duration-300 ${mobileOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'}`}
      >
        <div className="px-6 py-4 flex flex-col gap-1">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="text-deep-blue text-base font-medium py-3 px-2 rounded-lg hover:bg-light-blue/50 transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center justify-center px-6 py-3 bg-deep-blue text-white text-sm font-semibold rounded-full hover:bg-accent-blue transition-colors duration-300"
          >
            Pesan Laundry
          </a>
        </div>
      </div>
    </nav>
  );
}

/* ================================================================
   HERO SECTION
   ================================================================ */

function HeroSection() {
  return (
    <section id="beranda" className="bg-white pt-36 md:pt-40 pb-20 md:pb-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-[55%_45%] gap-10 md:gap-12 items-center">
          {/* Left — Text */}
          <div className="order-1">
            <ScrollReveal delay={0.1}>
              <span className="inline-flex items-center gap-2 px-5 py-2 bg-light-blue text-deep-blue text-sm font-semibold rounded-full mb-6">
                <Sparkles size={16} className="text-accent-blue" />
                Laundry Bersih & Wangi
              </span>
            </ScrollReveal>

            <ScrollReveal delay={0.2}>
              <h1 className="font-serif text-4xl md:text-[56px] lg:text-[64px] leading-[1.1] tracking-tight text-deep-blue mb-6"
                style={{ letterSpacing: '-1.2px' }}>
                Laundry{' '}
                <span className="bg-gradient-to-r from-transparent via-transparent to-light-blue bg-[length:100%_40%] bg-no-repeat bg-bottom">
                  Bersih, Wangi
                </span>
                , dan Siap Pakai
              </h1>
            </ScrollReveal>

            <ScrollReveal delay={0.3}>
              <p className="text-lg text-medium-gray leading-relaxed max-w-[520px] mb-6">
                FreshWash Laundry menyediakan layanan laundry kiloan dan satuan dengan proses cepat, rapi, dan terpercaya. Pakaian Anda bersih maksimal, wangi tahan lama, dan siap pakai dalam 1-2 hari. Tersedia layanan antar jemput untuk area Jakarta dan sekitarnya.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.4}>
              <div className="flex flex-wrap gap-3 mb-8">
                <span className="inline-flex items-center gap-2 px-4 py-2 border border-border-gray bg-white rounded-full text-sm text-deep-blue">
                  <Truck size={16} className="text-accent-blue" />
                  Antar Jemput Tersedia
                </span>
                <span className="inline-flex items-center gap-2 px-4 py-2 border border-border-gray bg-white rounded-full text-sm text-deep-blue">
                  <Clock size={16} className="text-accent-blue" />
                  Selesai 1-2 Hari
                </span>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={0.5}>
              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-deep-blue text-white text-sm font-semibold rounded-full hover:bg-accent-blue transition-colors duration-300 shadow-[0_2px_12px_rgba(0,174,239,0.25)]"
                >
                  Pesan Sekarang
                </a>
                <a
                  href="#harga"
                  className="inline-flex items-center justify-center px-8 py-4 border-2 border-deep-blue text-deep-blue text-sm font-semibold rounded-full hover:border-accent-blue hover:text-accent-blue transition-colors duration-300"
                >
                  Lihat Harga
                  <ArrowRight size={16} className="ml-2" />
                </a>
              </div>
            </ScrollReveal>
          </div>

          {/* Right — Hero Card */}
          <ScrollReveal delay={0.3} direction="right" className="order-2">
            <div className="relative rounded-3xl overflow-hidden shadow-[0_4px_24px_rgba(27,20,100,0.08)] bg-gradient-to-br from-white to-light-blue aspect-[4/3] md:aspect-auto md:h-[440px]">
              <img
                src="/images/hero-clean-clothes.jpg"
                alt="Pakaian bersih dan rapi"
                className="w-full h-full object-cover"
              />
              {/* Floating badge */}
              <div className="absolute bottom-4 right-4 bg-white rounded-full px-4 py-2 shadow-lg flex items-center gap-2">
                <Sparkles size={16} className="text-accent-blue" />
                <span className="text-sm font-semibold text-deep-blue">500+ Pelanggan Puas</span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   STATISTIK SECTION
   ================================================================ */

function StatistikSection() {
  return (
    <section className="bg-light-gray py-16 md:py-20">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {STATS.map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 0.1}>
              <div className="bg-white rounded-3xl p-8 md:p-10 text-center shadow-[0_4px_24px_rgba(27,20,100,0.08)] hover:shadow-[0_8px_32px_rgba(27,20,100,0.12)] hover:-translate-y-1 transition-all duration-300 cursor-default">
                <stat.icon size={40} className="text-accent-blue mx-auto mb-4" />
                <p className="font-serif text-4xl md:text-5xl text-deep-blue mb-2">{stat.number}</p>
                <p className="text-base text-medium-gray">{stat.label}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   LAYANAN SECTION
   ================================================================ */

function LayananSection() {
  return (
    <section id="layanan" className="bg-white py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <ScrollReveal>
          <SectionHeader
            tag="Layanan Kami"
            heading="Pilihan Layanan untuk Kebutuhan Anda"
            description="Dari laundry harian hingga perawatan khusus, kami siap membantu menjaga pakaian dan barang Anda tetap bersih dan terawat."
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {LAYANAN.map((item, i) => (
            <ScrollReveal key={item.title} delay={0.1 + i * 0.1}>
              <div className="group bg-white rounded-3xl border border-border-gray overflow-hidden shadow-[0_4px_24px_rgba(27,20,100,0.08)] hover:shadow-[0_8px_32px_rgba(27,20,100,0.12)] hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                <div className="aspect-[4/3] overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <item.icon size={20} className="text-accent-blue" />
                    <h3 className="font-serif text-xl md:text-2xl text-deep-blue">{item.title}</h3>
                  </div>
                  <p className="text-sm text-medium-gray leading-relaxed mb-4">{item.description}</p>
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-deep-blue group-hover:text-accent-blue transition-colors duration-200">
                    Pilih Layanan
                    <ArrowRight size={16} />
                  </span>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   HARGA SECTION
   ================================================================ */

function HargaSection() {
  return (
    <section id="harga" className="bg-light-gray py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <ScrollReveal>
          <SectionHeader
            tag="Harga & Paket"
            heading="Pilih Paket yang Sesuai"
            description="Harga transparan tanpa biaya tersembunyi. Pilih paket sesuai kebutuhan dan budget Anda."
            centered
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {PAKET.map((paket, i) => (
            <ScrollReveal key={paket.name} delay={0.15 + i * 0.15}>
              <div className={`relative bg-white rounded-3xl p-8 md:p-10 shadow-[0_4px_24px_rgba(27,20,100,0.08)] hover:shadow-[0_8px_32px_rgba(27,20,100,0.12)] hover:-translate-y-1 transition-all duration-300 ${paket.popular ? 'border-2 border-accent-blue' : 'border border-border-gray'}`}>
                {paket.popular && (
                  <span className="absolute -top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 py-1.5 bg-accent-blue text-white text-xs font-semibold rounded-full">
                    Paling Populer
                  </span>
                )}

                <h3 className="font-serif text-2xl md:text-4xl text-deep-blue mb-2">{paket.name}</h3>
                <div className="flex items-baseline gap-1 mb-3">
                  <span className="font-serif text-4xl md:text-5xl text-deep-blue">{paket.price}</span>
                  <span className="text-medium-gray text-base">{paket.unit}</span>
                </div>
                <div className="flex items-center gap-2 text-medium-gray text-sm mb-6">
                  <Clock size={16} />
                  <span>{paket.time}</span>
                </div>

                <div className="border-t border-border-gray pt-6 mb-6">
                  <ul className="space-y-3">
                    {paket.benefits.map(b => (
                      <li key={b} className="flex items-start gap-3 text-sm text-medium-gray">
                        <Check size={16} className="text-accent-blue mt-0.5 shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block w-full text-center py-4 rounded-full text-sm font-semibold transition-colors duration-300 ${paket.popular ? 'bg-accent-blue text-white hover:bg-deep-blue' : 'bg-deep-blue text-white hover:bg-accent-blue'}`}
                >
                  Pesan Paket
                </a>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   CARA KERJA SECTION
   ================================================================ */

function CaraKerjaSection() {
  return (
    <section id="cara-kerja" className="bg-white py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <ScrollReveal>
          <SectionHeader
            tag="Cara Kerja"
            heading="Cukup 4 Langkah, Pakaian Bersih Siap Diantar"
            description="Proses mudah dan praktis. Anda cukup menghubungi kami, sisanya biar kami yang urus."
          />
        </ScrollReveal>

        {/* Desktop: horizontal, Mobile: vertical */}
        <div className="relative">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {STEPS.map((step, i) => (
              <ScrollReveal key={step.number} delay={0.15 * i} className="relative">
                <div className="text-center">
                  {/* Step number (hidden on mobile) */}
                  <span className="hidden md:block font-serif text-6xl lg:text-7xl text-light-blue absolute -top-4 left-1/2 -translate-x-1/2 -z-10 select-none">
                    {step.number}
                  </span>

                  {/* Icon */}
                  <div className="w-16 h-16 md:w-[72px] md:h-[72px] rounded-full bg-light-blue border-2 border-border-gray flex items-center justify-center mx-auto mb-6 relative z-10">
                    <step.icon size={28} className="text-deep-blue" />
                  </div>

                  {/* Image */}
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden mb-5 shadow-[0_4px_16px_rgba(27,20,100,0.08)]">
                    <img src={step.image} alt={step.title} className="w-full h-full object-cover" />
                  </div>

                  <h3 className="font-serif text-xl md:text-2xl text-deep-blue mb-2">{step.title}</h3>
                  <p className="text-sm text-medium-gray leading-relaxed">{step.description}</p>
                </div>

                {/* Connecting line — horizontal on desktop, vertical on mobile */}
                {i < STEPS.length - 1 && (
                  <>
                    <div className="hidden md:block absolute top-10 left-[calc(50%+36px)] right-[calc(-50%+36px)] h-0.5 bg-border-gray" />
                    <div className="md:hidden absolute left-1/2 -translate-x-1/2 top-full h-8 w-0.5 bg-border-gray" />
                  </>
                )}
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   KEUNGGULAN SECTION
   ================================================================ */

function KeunggulanSection() {
  return (
    <section className="bg-deep-blue py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[40%_60%] gap-12 lg:gap-16">
          {/* Left — Text */}
          <ScrollReveal>
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.1em] text-accent-blue mb-3">
                Mengapa FreshWash?
              </p>
              <h2 className="font-serif text-3xl md:text-[48px] leading-tight text-white mb-4" style={{ letterSpacing: '-0.02em' }}>
                Keunggulan yang Membuat Pelanggan Setia
              </h2>
              <p className="text-base leading-relaxed text-white/70">
                Kami memahami bahwa kebersihan dan kenyamanan adalah prioritas. FreshWash hadir dengan standar kualitas tinggi dan layanan yang selalu mengutamakan kepuasan pelanggan.
              </p>
            </div>
          </ScrollReveal>

          {/* Right — Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {KEUNGGULAN.map((item, i) => (
              <ScrollReveal key={item.title} delay={0.08 * i}>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                    <item.icon size={22} className="text-accent-blue" />
                  </div>
                  <div>
                    <h4 className="font-serif text-lg text-white mb-1">{item.title}</h4>
                    <p className="text-sm text-white/60 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   TESTIMONI SECTION
   ================================================================ */

function TestimoniSection() {
  return (
    <section className="bg-light-gray py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <ScrollReveal>
          <SectionHeader
            tag="Testimoni"
            heading="Apa Kata Pelanggan Kami?"
            centered
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {TESTIMONI.map((t, i) => (
            <ScrollReveal key={t.name} delay={0.12 * i}>
              <div className="bg-white rounded-3xl p-8 md:p-10 shadow-[0_4px_24px_rgba(27,20,100,0.08)] border-t-4 border-accent-blue hover:shadow-[0_8px_32px_rgba(27,20,100,0.12)] transition-shadow duration-300">
                <Quote size={32} className="text-light-blue mb-4" />
                <p className="text-base text-medium-gray leading-relaxed italic mb-6">"{t.quote}"</p>

                <div className="flex items-center gap-4 mb-3">
                  <div className="w-12 h-12 rounded-full bg-light-blue flex items-center justify-center font-serif text-lg text-deep-blue">
                    {t.initial}
                  </div>
                  <div>
                    <p className="text-base font-semibold text-deep-blue">{t.name}</p>
                    <p className="text-sm text-medium-gray">{t.role}</p>
                  </div>
                </div>

                <div className="flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={16} className="text-accent-blue fill-accent-blue" />
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================================================================
   KONTAK CTA SECTION
   ================================================================ */

function KontakCTASection() {
  return (
    <section id="kontak" className="bg-white py-20 md:py-24">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <ScrollReveal direction="scale">
          <div className="max-w-[800px] mx-auto rounded-[32px] p-10 md:p-16 text-center shadow-[0_8px_40px_rgba(27,20,100,0.1)] bg-gradient-to-br from-white to-light-blue">
            <div className="w-16 h-16 rounded-full bg-white shadow-md flex items-center justify-center mx-auto mb-6">
              <Phone size={28} className="text-accent-blue" />
            </div>

            <h2 className="font-serif text-3xl md:text-[48px] leading-tight text-deep-blue mb-4" style={{ letterSpacing: '-0.02em' }}>
              Tidak Sempat Mencuci? Biar Kami yang Urus.
            </h2>
            <p className="text-lg text-medium-gray leading-relaxed max-w-[560px] mx-auto mb-8">
              Hubungi FreshWash sekarang dan biarkan kami mengurus pakaian Anda. Laundry bersih, wangi, dan siap pakai hanya dalam 1-2 hari.
            </p>

            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-accent-blue text-white text-sm font-semibold rounded-full hover:bg-deep-blue transition-colors duration-300 shadow-[0_2px_12px_rgba(0,174,239,0.25)]"
            >
              <Phone size={18} />
              Hubungi via WhatsApp
            </a>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mt-10 text-sm text-medium-gray">
              <span className="inline-flex items-center gap-2">
                <MapPin size={18} />
                Jl. Sudirman No. 45, Jakarta
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock size={18} />
                Buka Setiap Hari 08.00 – 20.00
              </span>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}

/* ================================================================
   FOOTER COMPONENT
   ================================================================ */

function Footer() {
  return (
    <footer className="bg-deep-blue pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-1.5 mb-4">
              <span className="font-serif text-xl text-white">FreshWash</span>
              <span className="w-1.5 h-1.5 rounded-full bg-accent-blue inline-block mt-1"></span>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Laundry bersih, wangi, dan siap pakai untuk keluarga, mahasiswa, dan pekerja.
            </p>
          </div>

          {/* Menu */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">Menu</p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/70 hover:text-white transition-colors duration-200">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Kontak */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">Kontak Kami</p>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li>WhatsApp: 0812-3456-7890</li>
              <li>Jl. Sudirman No. 45, Jakarta</li>
              <li>Buka Setiap Hari 08.00 – 20.00</li>
            </ul>
          </div>

          {/* Sosial Media */}
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-white/50 mb-4">Ikuti Kami</p>
            <div className="flex gap-4">
              <a href="#" className="text-white/70 hover:text-white transition-colors duration-200" aria-label="Instagram">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-white/70 hover:text-white transition-colors duration-200" aria-label="Facebook">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-6 text-center">
          <p className="text-sm text-white/50">
            2025 FreshWash Laundry. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ================================================================
   APP ROOT
   ================================================================ */

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroSection />
        <StatistikSection />
        <LayananSection />
        <HargaSection />
        <CaraKerjaSection />
        <KeunggulanSection />
        <TestimoniSection />
        <KontakCTASection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
