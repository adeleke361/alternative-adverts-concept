import React, { useMemo, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Clock3,
  MapPin,
  Menu,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import altLogo from "./assets/alt-logo.png";

const featuredBoards = [
  {
    id: 1,
    title: "Premium Digital Billboard",
    location: "Lekki-Epe Expressway, Lagos",
    type: "Digital",
    rate: "₦1.2M / month",
    traffic: "High Traffic",
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 2,
    title: "Unipole Billboard",
    location: "Third Mainland Bridge, Lagos",
    type: "Static",
    rate: "₦3.5M / month",
    traffic: "Prime Route",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 3,
    title: "Roadside Billboard",
    location: "Ahmadu Bello Way, Abuja",
    type: "Outdoor",
    rate: "₦850K / month",
    traffic: "City Centre",
    image:
      "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    id: 4,
    title: "Bridge Approach Billboard",
    location: "Port Harcourt-Aba Road, Rivers",
    type: "Outdoor",
    rate: "₦950K / month",
    traffic: "Busy Corridor",
    image:
      "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=1200&q=80",
  },
];

const cityCoverage = [
  "Lagos",
  "Abuja",
  "Port Harcourt",
  "Ibadan",
  "Benin",
  "Enugu",
  "Abeokuta",
  "Asaba",
];

const trustPoints = [
  {
    title: "Cleaner brand experience",
    text: "Present the business in a more modern, premium, and trustworthy way.",
    icon: <Sparkles className="h-5 w-5" />,
  },
  {
    title: "Better inquiry flow",
    text: "Help customers move from interest to quote request more easily.",
    icon: <Phone className="h-5 w-5" />,
  },
  {
    title: "Stronger decision path",
    text: "Make billboard discovery easier to understand and act on.",
    icon: <Search className="h-5 w-5" />,
  },
];

const benefits = [
  {
    title: "Premium digital presence",
    text: "A better front end helps Alternative Adverts look more established and more ready for serious brands.",
    icon: <ShieldCheck className="h-6 w-6" />,
  },
  {
    title: "Faster customer action",
    text: "Cleaner pages and better call-to-action paths can help customers get to the next step faster.",
    icon: <Clock3 className="h-6 w-6" />,
  },
  {
    title: "Better billboard discovery",
    text: "A better listings experience can make it easier for users to browse locations and compare options.",
    icon: <MapPin className="h-6 w-6" />,
  },
];

function cn(...classes) {
  return classes.filter(Boolean).join(" ");
}

function BrandMark({ dark = true }) {
  return (
    <div
      className={`flex h-11 w-11 items-center justify-center rounded-xl p-1 shadow-lg ${
        dark
          ? "bg-black/30 shadow-red-900/20"
          : "bg-zinc-950 shadow-red-900/10"
      }`}
    >
      <img
        src={altLogo}
        alt="Alternative Adverts logo"
        className="h-10 w-10 object-contain"
      />
    </div>
  );
}

function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto mt-4 max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-white/10 bg-black/25 shadow-[0_20px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          <div className="flex items-center justify-between px-5 py-4 lg:px-7">
            <div className="flex items-center gap-3">
              <BrandMark dark />
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-white/70">
                  Alternative Adverts
                </div>
                <div className="text-sm text-white/85">
                  Outdoor Advertising Solutions
                </div>
              </div>
            </div>

            <nav className="hidden items-center gap-8 md:flex">
              {["Spaces", "Locations", "How It Works", "Request Quote"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-sm font-medium text-white/80 transition hover:text-white"
                >
                  {item}
                </a>
              ))}
            </nav>

            <div className="hidden md:block">
              <button className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-red-50">
                Talk to the Team
              </button>
            </div>

            <button
              className="rounded-xl border border-white/15 p-2 text-white md:hidden"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

          {open && (
            <div className="border-t border-white/10 px-5 py-4 md:hidden">
              <div className="flex flex-col gap-4">
                {["Spaces", "Locations", "How It Works", "Request Quote"].map((item) => (
                  <a key={item} href="#" className="text-sm font-medium text-white/85">
                    {item}
                  </a>
                ))}
                <button className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-zinc-950">
                  Talk to the Team
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#09090b] text-white">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=1800&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,7,0.9)_0%,rgba(5,5,7,0.72)_42%,rgba(5,5,7,0.55)_100%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(190,24,52,0.28),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.06),transparent_22%)]" />

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-4 pb-16 pt-36 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.28em] text-white/80 backdrop-blur">
            <Sparkles className="h-4 w-4 text-red-400" />
            Premium Billboard Marketplace Concept
          </div>

          <h1 className="mt-7 text-5xl font-semibold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Find billboard spaces that match the quality of your campaign.
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">
            A bold new digital direction for Alternative Adverts — designed to make
            billboard discovery, customer inquiries, and quote requests feel cleaner,
            faster, and more premium.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <button className="inline-flex items-center justify-center rounded-2xl bg-red-700 px-7 py-4 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(127,29,29,0.45)] transition hover:bg-red-800">
              Request a Quote
            </button>
            <button className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/5 px-7 py-4 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10">
              View Billboard Spaces
            </button>
          </div>

          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            {trustPoints.map((point) => (
              <div
                key={point.title}
                className="rounded-2xl border border-white/10 bg-white/8 p-5 shadow-[0_18px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl"
              >
                <div className="inline-flex rounded-xl bg-red-700/20 p-3 text-red-300">
                  {point.icon}
                </div>
                <div className="mt-4 text-base font-semibold text-white">{point.title}</div>
                <div className="mt-2 text-sm leading-6 text-white/68">{point.text}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-red-700/20 blur-3xl" />
          <div className="absolute -bottom-12 right-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />

          <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-white/10 p-4 shadow-[0_35px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
            <div className="rounded-[1.6rem] border border-white/10 bg-[#0f0f12]/90 p-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="text-xs font-semibold uppercase tracking-[0.32em] text-white/45">
                    Campaign Search
                  </div>
                  <div className="mt-2 text-2xl font-semibold text-white">
                    Find billboard locations faster
                  </div>
                  <div className="mt-2 max-w-md text-sm leading-6 text-white/65">
                    Search by city, route, board type, and budget — then move straight
                    to inquiry.
                  </div>
                </div>
                <div className="rounded-full border border-red-400/30 bg-red-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-red-300">
                  Live Concept
                </div>
              </div>

              <div className="mt-6 space-y-4 rounded-[1.5rem] border border-white/8 bg-white/[0.03] p-4">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4">
                  <MapPin className="h-5 w-5 text-red-400" />
                  <input
                    placeholder="Search city, route, or location"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <select className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/70 outline-none">
                    <option className="text-black">All board types</option>
                    <option className="text-black">Digital Billboard</option>
                    <option className="text-black">Unipole Billboard</option>
                    <option className="text-black">Gantry Billboard</option>
                    <option className="text-black">Roadside Billboard</option>
                  </select>

                  <select className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-4 text-sm text-white/70 outline-none">
                    <option className="text-black">Select budget range</option>
                    <option className="text-black">Below ₦1,000,000</option>
                    <option className="text-black">₦1,000,000 - ₦5,000,000</option>
                    <option className="text-black">Above ₦5,000,000</option>
                  </select>
                </div>

                <button className="inline-flex w-full items-center justify-center rounded-2xl bg-red-700 px-5 py-4 text-sm font-semibold text-white transition hover:bg-red-800">
                  <Search className="mr-2 h-4 w-4" />
                  Search Available Options
                </button>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="text-xs uppercase tracking-[0.24em] text-white/40">
                    Main Focus
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">
                    Better customer journey
                  </div>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="text-xs uppercase tracking-[0.24em] text-white/40">
                    Outcome
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">
                    Stronger trust and easier conversion
                  </div>
                </div>
              </div>
            </div>
          </div>

          
        </div>
      </div>
    </section>
  );
}

function LogoStrip() {
  const logos = useMemo(
    () => ["MTN", "Airtel", "FirstBank", "Glo", "British Council", "Betway"],
    []
  );

  return (
    <section className="relative border-y border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-zinc-400">
          Built to look ready for serious brands
        </div>
        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((logo) => (
            <div
              key={logo}
              className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-5 text-center text-sm font-semibold text-zinc-700 shadow-sm"
            >
              {logo}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedShowcase() {
  const main = featuredBoards[0];
  const others = featuredBoards.slice(1);

  return (
    <section className="bg-[#f6f4f1] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-[0.22em] text-red-700">
              Featured Billboard Spaces
            </div>
            <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
              A more premium way to discover billboard opportunities
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-600">
              Instead of crowded browsing and weak visual hierarchy, this concept presents
              billboard options in a cleaner and more confident way.
            </p>
          </div>

          <button className="inline-flex items-center rounded-2xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-zinc-900 shadow-sm transition hover:border-red-300 hover:text-red-700">
            Explore More Spaces
            <ArrowRight className="ml-2 h-4 w-4" />
          </button>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_20px_80px_rgba(0,0,0,0.08)]">
            <div className="relative h-[430px] overflow-hidden">
              <img
                src={main.image}
                alt={main.title}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(0,0,0,0.12)_0%,rgba(0,0,0,0.68)_100%)]" />
              <div className="absolute left-6 top-6 rounded-full bg-white/15 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-white backdrop-blur">
                {main.type}
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                <div className="max-w-xl">
                  <h3 className="text-2xl font-semibold text-white sm:text-3xl">
                    {main.title}
                  </h3>
                  <p className="mt-3 flex items-center gap-2 text-sm text-white/80">
                    <MapPin className="h-4 w-4 text-red-300" />
                    {main.location}
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-full bg-red-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-red-700">
                  {main.traffic}
                </span>
                <span className="rounded-full bg-zinc-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-600">
                  Rate: {main.rate}
                </span>
              </div>

              <button className="inline-flex items-center text-sm font-semibold text-zinc-900 transition hover:text-red-700">
                View Board Details
                <ChevronRight className="ml-1 h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="grid gap-6">
            {others.map((board) => (
              <div
                key={board.id}
                className="group overflow-hidden rounded-[1.7rem] bg-white shadow-[0_15px_60px_rgba(0,0,0,0.08)]"
              >
                <div className="grid md:grid-cols-[0.95fr_1.05fr]">
                  <div className="relative min-h-[220px] overflow-hidden">
                    <img
                      src={board.image}
                      alt={board.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/20" />
                  </div>

                  <div className="flex flex-col justify-between p-6">
                    <div>
                      <div className="inline-flex rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-red-700">
                        {board.type}
                      </div>
                      <h3 className="mt-4 text-xl font-semibold text-zinc-950">{board.title}</h3>
                      <p className="mt-3 flex items-center gap-2 text-sm text-zinc-500">
                        <MapPin className="h-4 w-4 text-red-700" />
                        {board.location}
                      </p>
                    </div>

                    <div className="mt-6 flex items-end justify-between">
                      <div>
                        <div className="text-xs uppercase tracking-[0.2em] text-zinc-400">
                          Rate
                        </div>
                        <div className="mt-1 text-base font-semibold text-red-700">
                          {board.rate}
                        </div>
                      </div>
                      <button className="inline-flex items-center text-sm font-semibold text-zinc-900 transition hover:text-red-700">
                        See Details
                        <ChevronRight className="ml-1 h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function LocationSection() {
  return (
    <section className="relative overflow-hidden bg-[#0b0b0d] py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(185,28,28,0.22),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_20%)]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.25em] text-red-400">
            Prime Routes & Cities
          </div>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Billboard opportunities across major Nigerian commercial routes
          </h2>
          <p className="mt-6 max-w-xl text-base leading-8 text-white/72">
            This section is designed to make the business feel bigger, stronger, and more
            market-ready — showing clear coverage across key cities and advertising routes.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Make location coverage easier to understand",
              "Support stronger customer confidence",
              "Show a wider sense of market presence",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-red-400" />
                <span className="text-sm leading-7 text-white/75">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {cityCoverage.map((city, index) => (
            <div
              key={city}
              className={cn(
                "group rounded-[1.6rem] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-xl transition hover:-translate-y-1 hover:bg-white/[0.08] hover:shadow-[0_18px_60px_rgba(0,0,0,0.35)]",
                index === 0 || index === 5 ? "sm:col-span-2" : ""
              )}
            >
              <div className="text-xs uppercase tracking-[0.24em] text-white/35">Coverage</div>
              <div className="mt-6 text-2xl font-semibold text-white">{city}</div>
              <div className="mt-2 text-sm text-white/58">Campaign-ready location</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section className="bg-white py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
            Why This Direction Matters
          </div>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            A better website can help the business look stronger and convert interest faster
          </h2>
          <p className="mt-5 text-base leading-8 text-zinc-600">
            The goal is not only to make the site look better. It is to support a more
            premium customer experience, better inquiry flow, and a clearer path to action.
          </p>
        </div>

        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {benefits.map((item) => (
            <div
              key={item.title}
              className="rounded-[1.8rem] border border-zinc-200 bg-[#faf9f7] p-8 shadow-[0_15px_50px_rgba(0,0,0,0.05)]"
            >
              <div className="inline-flex rounded-2xl bg-red-50 p-4 text-red-700">{item.icon}</div>
              <h3 className="mt-6 text-xl font-semibold text-zinc-950">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-600">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function QuoteSection() {
  return (
    <section className="relative overflow-hidden bg-[#111114] py-24 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(185,28,28,0.22),transparent_25%),radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.05),transparent_20%)]" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.22em] text-red-400">
            Campaign Inquiry
          </div>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Tell us about your campaign
          </h2>
          <p className="mt-5 max-w-xl text-base leading-8 text-white/72">
            A cleaner inquiry experience helps customers share the right details early and
            helps the team respond better and faster.
          </p>

          <div className="mt-9 space-y-4">
            {[
              "Capture budget and preferred locations early",
              "Reduce confusion during follow-up",
              "Create a cleaner path from inquiry to quote",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 text-red-400" />
                <span className="text-sm leading-7 text-white/75">{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-4 shadow-[0_25px_90px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
          <div className="rounded-[1.6rem] bg-white p-7 text-zinc-950 sm:p-8">
            <h3 className="text-2xl font-semibold">Request a quote</h3>
            <p className="mt-2 text-sm leading-6 text-zinc-500">
              Fill in a few details and the team can follow up with suitable billboard options.
            </p>

            <form className="mt-8 space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="Full name"
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-sm outline-none transition focus:border-red-300"
                />
                <input
                  placeholder="Company name"
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-sm outline-none transition focus:border-red-300"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="Email address"
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-sm outline-none transition focus:border-red-300"
                />
                <input
                  placeholder="Phone number"
                  className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-sm outline-none transition focus:border-red-300"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <select className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-sm text-zinc-500 outline-none transition focus:border-red-300">
                  <option>Preferred location</option>
                  <option>Lagos</option>
                  <option>Abuja</option>
                  <option>Port Harcourt</option>
                  <option>Ibadan</option>
                </select>

                <select className="rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-sm text-zinc-500 outline-none transition focus:border-red-300">
                  <option>Budget range</option>
                  <option>Below ₦1,000,000</option>
                  <option>₦1,000,000 - ₦5,000,000</option>
                  <option>Above ₦5,000,000</option>
                </select>
              </div>

              <textarea
                rows={5}
                placeholder="Tell us what you want to advertise and any locations you have in mind"
                className="w-full rounded-2xl border border-zinc-200 bg-zinc-50 px-4 py-4 text-sm outline-none transition focus:border-red-300"
              />

              <button className="inline-flex w-full items-center justify-center rounded-2xl bg-red-700 px-5 py-4 text-sm font-semibold text-white transition hover:bg-red-800">
                Submit Inquiry
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="bg-[#faf7f3] py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2.2rem] bg-zinc-950 px-8 py-14 text-white shadow-[0_30px_100px_rgba(0,0,0,0.28)] sm:px-12">
          <div className="max-w-3xl">
            <div className="text-sm font-semibold uppercase tracking-[0.24em] text-red-400">
              Stronger Digital Direction
            </div>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              Make Alternative Adverts look faster, stronger, and easier to do business with
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/72">
              This concept shows how the website can become a stronger front end for trust,
              billboard discovery, and customer action.
            </p>

            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <button className="rounded-2xl bg-red-700 px-6 py-4 text-sm font-semibold text-white transition hover:bg-red-800">
                Discuss This Direction
              </button>
              <button className="rounded-2xl border border-white/15 bg-white/5 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/10">
                View More Concepts
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3">
            <BrandMark dark={false} />
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.3em] text-zinc-500">
                Alternative Adverts
              </div>
              <div className="text-sm text-zinc-400">Outdoor Advertising Solutions</div>
            </div>
          </div>

          <p className="mt-5 max-w-sm text-sm leading-7 text-zinc-600">
            A premium website concept showing how Alternative Adverts can present billboard
            spaces, customer inquiries, and brand trust more effectively online.
          </p>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
            Billboard Categories
          </div>
          <ul className="mt-5 space-y-3 text-sm text-zinc-600">
            <li>Digital Billboards</li>
            <li>Unipole Billboards</li>
            <li>Gantry Billboards</li>
            <li>Roadside Displays</li>
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
            Customer Journey
          </div>
          <ul className="mt-5 space-y-3 text-sm text-zinc-600">
            <li>Browse Locations</li>
            <li>Compare Options</li>
            <li>Request a Quote</li>
            <li>Talk to the Team</li>
          </ul>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-400">
            Concept Focus
          </div>
          <ul className="mt-5 space-y-3 text-sm text-zinc-600">
            <li>Better visual trust</li>
            <li>Cleaner user experience</li>
            <li>Stronger inquiry flow</li>
            <li>Premium brand feel</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-200 px-4 py-6 text-center text-xs uppercase tracking-[0.2em] text-zinc-400">
        Concept redesign direction for Alternative Adverts
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-900">
      <NavBar />
      <Hero />
      <LogoStrip />
      <FeaturedShowcase />
      <LocationSection />
      <BenefitsSection />
      <QuoteSection />
      <FinalCTA />
      <Footer />
    </div>
  );
}