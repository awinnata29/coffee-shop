const categories = [
  "All Menu",
  "Signature",
  "Milk Coffee",
  "Black Coffee",
  "Cold Brew",
  "Pastry",
];

const menuItems = [
  {
    name: "Medan Signature",
    category: "Signature",
    price: "32K",
    desc: "Espresso, fresh milk, palm sugar, creamy body.",
    image:
      "https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Aren Velvet",
    category: "Milk Coffee",
    price: "30K",
    desc: "Palm sugar coffee with smooth creamy finish.",
    image:
      "https://images.unsplash.com/photo-1522992319-0365e5f11656?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Mandheling Black",
    category: "Black Coffee",
    price: "27K",
    desc: "Bold Sumatra coffee, earthy and clean.",
    image:
      "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Cold White Cream",
    category: "Cold Brew",
    price: "35K",
    desc: "Cold coffee, soft foam, vanilla aroma.",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Caramel Cloud",
    category: "Milk Coffee",
    price: "34K",
    desc: "Caramel, espresso, milk, and soft sweetness.",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Iced Mocha",
    category: "Cold Brew",
    price: "33K",
    desc: "Chocolate coffee with creamy texture.",
    image:
      "https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Manual Brew V60",
    category: "Black Coffee",
    price: "31K",
    desc: "Clean, aromatic, and carefully brewed.",
    image:
      "https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=900&q=90",
  },
  {
    name: "Butter Croissant",
    category: "Pastry",
    price: "25K",
    desc: "Flaky butter croissant for coffee pairing.",
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=900&q=90",
  },
];

const values = [
  {
    number: "01",
    title: "Fast Order",
    desc: "Pesan lewat WhatsApp, pickup, atau dine-in tanpa ribet.",
  },
  {
    number: "02",
    title: "Premium Taste",
    desc: "Racikan bold khas Medan dengan rasa smooth dan konsisten.",
  },
  {
    number: "03",
    title: "Comfort Place",
    desc: "Tempat nyaman buat kerja, ngobrol, meeting, atau santai.",
  },
];

const reviews = [
  {
    name: "Raka",
    text: "UI tempatnya keren, modern, dan vibes-nya mahal. Kopinya juga enak.",
  },
  {
    name: "Dinda",
    text: "Menu signature-nya smooth banget. Cocok buat yang suka kopi creamy.",
  },
  {
    name: "Fajar",
    text: "Tempatnya nyaman buat kerja. Layout duduknya juga enak.",
  },
];

export default function App() {
  return (
    <main className="min-h-screen bg-[#11100e] text-[#f8f1e7]">
      <Navbar />
      <Hero />
      <QuickOrder />
      <MenuSection />
      <WhyUs />
      <Showcase />
      <Reviews />
      <Location />
      <Footer />
    </main>
  );
}

function Navbar() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full px-4 pt-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between rounded-full border border-white/10 bg-[#1b1916]/80 px-5 py-3 shadow-2xl shadow-black/20 backdrop-blur-xl">
        <a href="#home" className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-[#d7a85d] text-sm font-black text-[#11100e]">
            KM
          </div>
          <div>
            <p className="text-base font-black tracking-[-0.04em]">
              Kopi Medan
            </p>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-white/40">
              Modern Coffee
            </p>
          </div>
        </a>

        <nav className="hidden items-center gap-7 text-sm font-bold text-white/55 md:flex">
          <a href="#menu" className="hover:text-white">
            Menu
          </a>
          <a href="#why" className="hover:text-white">
            Why Us
          </a>
          <a href="#reviews" className="hover:text-white">
            Reviews
          </a>
          <a href="#location" className="hover:text-white">
            Location
          </a>
        </nav>

        <a
          href="https://wa.me/6281234567890"
          className="rounded-full bg-[#f8f1e7] px-5 py-2.5 text-sm font-black text-[#11100e] transition hover:bg-[#d7a85d]"
        >
          Order
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden px-4 pt-28">
      <div className="absolute left-0 top-0 h-[420px] w-[420px] rounded-full bg-[#d7a85d]/20 blur-[120px]" />
      <div className="absolute bottom-10 right-0 h-[520px] w-[520px] rounded-full bg-[#6b3f1f]/30 blur-[140px]" />

      <div className="relative mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 backdrop-blur md:p-10">
          <div className="flex w-fit items-center gap-2 rounded-full bg-[#d7a85d]/10 px-3 py-2 text-xs font-black uppercase tracking-[0.18em] text-[#d7a85d]">
            Fresh Daily
          </div>

          <h1 className="mt-6 max-w-xl text-5xl font-black leading-[0.95] tracking-[-0.07em] md:text-7xl">
            Coffee that fits your daily flow.
          </h1>

          <p className="mt-6 max-w-lg text-base leading-7 text-white/55">
            Kopi Medan adalah coffee space modern dengan rasa khas Sumatera,
            order cepat, tempat nyaman, dan menu yang dibuat untuk aktivitas
            harian.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="rounded-full bg-[#d7a85d] px-6 py-3 text-sm font-black text-[#11100e] transition hover:-translate-y-1 hover:bg-[#f8f1e7]"
            >
              View Menu
            </a>
            <a
              href="#location"
              className="rounded-full border border-white/10 px-6 py-3 text-sm font-black text-white transition hover:-translate-y-1 hover:bg-white/10"
            >
              Find Store
            </a>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3">
            <Metric value="8+" label="Menu" />
            <Metric value="4.9" label="Rating" />
            <Metric value="15m" label="Pickup" />
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-[1fr_0.62fr]">
          <div className="relative min-h-[520px] overflow-hidden rounded-[2rem]">
            <img
              src="https://images.unsplash.com/photo-1511081692775-05d0f180a065?auto=format&fit=crop&w=1400&q=90"
              alt="Kopi Medan store"
              className="h-full min-h-[520px] w-full object-cover"
            />

            <div className="absolute inset-x-5 bottom-5 rounded-[1.5rem] border border-white/10 bg-black/45 p-5 backdrop-blur-xl">
              <p className="text-xs font-black uppercase tracking-[0.25em] text-[#d7a85d]">
                Best Seller
              </p>
              <div className="mt-3 flex items-end justify-between gap-5">
                <div>
                  <h3 className="text-2xl font-black">Medan Signature</h3>
                  <p className="mt-1 text-sm text-white/50">
                    creamy, bold, palm sugar
                  </p>
                </div>
                <p className="text-2xl font-black text-[#d7a85d]">32K</p>
              </div>
            </div>
          </div>

          <div className="grid gap-5">
            <HeroMiniCard
              title="Open Hours"
              value="08.00 - 23.00"
              desc="Everyday"
            />
            <HeroMiniImage />
          </div>
        </div>
      </div>
    </section>
  );
}

function Metric({ value, label }) {
  return (
    <div className="rounded-2xl bg-[#f8f1e7] p-4 text-[#11100e]">
      <p className="text-2xl font-black tracking-[-0.05em]">{value}</p>
      <p className="mt-1 text-[10px] font-black uppercase tracking-[0.2em] text-[#7a5630]">
        {label}
      </p>
    </div>
  );
}

function HeroMiniCard({ title, value, desc }) {
  return (
    <div className="rounded-[2rem] bg-[#d7a85d] p-6 text-[#11100e]">
      <p className="text-xs font-black uppercase tracking-[0.22em] opacity-70">
        {title}
      </p>
      <p className="mt-5 text-3xl font-black tracking-[-0.06em]">{value}</p>
      <p className="mt-2 text-sm font-bold opacity-60">{desc}</p>
    </div>
  );
}

function HeroMiniImage() {
  return (
    <div className="relative min-h-[260px] overflow-hidden rounded-[2rem]">
      <img
        src="https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=800&q=90"
        alt="Coffee brewing"
        className="h-full min-h-[260px] w-full object-cover"
      />
    </div>
  );
}

function QuickOrder() {
  return (
    <section className="px-4 py-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-4">
        <QuickItem label="Pickup" value="15 min ready" />
        <QuickItem label="Dine In" value="Cozy space" />
        <QuickItem label="Payment" value="Cashless ready" />
        <QuickItem label="Location" value="Medan city" />
      </div>
    </section>
  );
}

function QuickItem({ label, value }) {
  return (
    <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.04] p-5">
      <p className="text-[10px] font-black uppercase tracking-[0.24em] text-[#d7a85d]">
        {label}
      </p>
      <p className="mt-2 font-black">{value}</p>
    </div>
  );
}

function MenuSection() {
  return (
    <section id="menu" className="px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-black uppercase tracking-[0.3em] text-[#d7a85d]">
              Our Menu
            </p>
            <h2 className="mt-3 text-4xl font-black leading-tight tracking-[-0.06em] md:text-5xl">
              Pick your mood.
            </h2>
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((item) => (
              <button
                key={item}
                className="shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-black text-white/60 transition hover:bg-[#d7a85d] hover:text-[#11100e]"
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {menuItems.map((item) => (
            <MenuCard key={item.name} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function MenuCard({ item }) {
  return (
    <article className="group overflow-hidden rounded-[1.5rem] bg-[#f8f1e7] text-[#11100e] transition hover:-translate-y-1">
      <div className="relative overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="h-52 w-full object-cover transition duration-700 group-hover:scale-105"
        />
        <p className="absolute left-4 top-4 rounded-full bg-[#11100e]/80 px-3 py-1.5 text-[10px] font-black uppercase tracking-[0.18em] text-[#f8f1e7] backdrop-blur">
          {item.category}
        </p>
      </div>

      <div className="p-5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-xl font-black leading-tight tracking-[-0.04em]">
            {item.name}
          </h3>
          <p className="font-black text-[#9b5b2b]">{item.price}</p>
        </div>

        <p className="mt-3 text-sm leading-6 text-[#59483e]">{item.desc}</p>

        <button className="mt-5 rounded-full bg-[#11100e] px-4 py-2 text-xs font-black text-white transition hover:bg-[#9b5b2b]">
          Add Order
        </button>
      </div>
    </article>
  );
}

function WhyUs() {
  return (
    <section id="why" className="px-4 py-16">
      <div className="mx-auto grid max-w-7xl gap-4 lg:grid-cols-3">
        {values.map((item) => (
          <div
            key={item.title}
            className="rounded-[2rem] border border-white/10 bg-white/[0.04] p-7"
          >
            <p className="text-sm font-black text-[#d7a85d]">{item.number}</p>
            <h3 className="mt-8 text-3xl font-black tracking-[-0.06em]">
              {item.title}
            </h3>
            <p className="mt-4 leading-7 text-white/55">{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Showcase() {
  return (
    <section className="px-4 py-16">
      <div className="mx-auto grid max-w-7xl gap-5 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="rounded-[2rem] bg-[#d7a85d] p-8 text-[#11100e] md:p-10">
          <p className="text-xs font-black uppercase tracking-[0.28em] opacity-70">
            The Space
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-0.06em]">
            Not just coffee. A daily reset.
          </h2>
          <p className="mt-5 leading-7 opacity-70">
            Ruang dibuat simple, hangat, dan nyaman supaya pelanggan bisa datang
            untuk fokus, ngobrol, atau rehat sebentar dari rutinitas.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <img
            src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=900&q=90"
            alt="Cafe table"
            className="h-[360px] w-full rounded-[2rem] object-cover"
          />
          <img
            src="https://images.unsplash.com/photo-1521017432531-fbd92d768814?auto=format&fit=crop&w=900&q=90"
            alt="Cafe interior"
            className="h-[360px] w-full rounded-[2rem] object-cover"
          />
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="px-4 py-16">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-xs font-black uppercase tracking-[0.3em] text-[#d7a85d]">
            Reviews
          </p>
          <h2 className="mt-3 text-4xl font-black tracking-[-0.06em] md:text-5xl">
            What they say.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {reviews.map((item) => (
            <article
              key={item.name}
              className="rounded-[2rem] bg-[#f8f1e7] p-6 text-[#11100e]"
            >
              <p className="text-5xl font-black text-[#9b5b2b]">“</p>
              <p className="mt-2 leading-7 text-[#59483e]">{item.text}</p>
              <p className="mt-6 font-black">{item.name}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Location() {
  return (
    <section id="location" className="px-4 py-16">
      <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2rem] bg-[#f8f1e7] text-[#11100e] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="p-7 md:p-10">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-[#9b5b2b]">
            Location
          </p>
          <h2 className="mt-4 text-4xl font-black leading-tight tracking-[-0.06em] md:text-5xl">
            Visit Kopi Medan today.
          </h2>

          <div className="mt-8 space-y-3">
            <Info label="Address" value="Jl. Merdeka No. 21, Medan" />
            <Info label="Open" value="Everyday, 08.00 - 23.00 WIB" />
            <Info label="WhatsApp" value="0812-3456-7890" />
          </div>

          <a
            href="https://wa.me/6281234567890"
            className="mt-8 inline-flex rounded-full bg-[#11100e] px-6 py-3 text-sm font-black text-white transition hover:bg-[#9b5b2b]"
          >
            Chat WhatsApp
          </a>
        </div>

        <div className="min-h-[420px] bg-[#11100e]">
          <iframe
            title="Lokasi Kopi Medan"
            className="h-full min-h-[420px] w-full grayscale"
            src="https://www.google.com/maps?q=Medan&output=embed"
            loading="lazy"
          />
        </div>
      </div>
    </section>
  );
}

function Info({ label, value }) {
  return (
    <div className="rounded-2xl bg-white p-4">
      <p className="text-[10px] font-black uppercase tracking-[0.22em] text-[#9b5b2b]">
        {label}
      </p>
      <p className="mt-2 font-black">{value}</p>
    </div>
  );
}

function Footer() {
  return (
    <footer className="px-4 py-8">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center">
        <div>
          <p className="text-xl font-black tracking-[-0.04em]">Kopi Medan</p>
          <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.3em] text-white/35">
            Modern Coffee House
          </p>
        </div>

        <p className="text-sm font-semibold text-white/40">
          © 2026 Kopi Medan. Built for daily coffee moments.
        </p>
      </div>
    </footer>
  );
}