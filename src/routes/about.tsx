import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Award, Compass, GraduationCap, Heart, MapPin, Users } from "lucide-react";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About Travel Africa Agency - Our Story & Mission",
      },
      {
        name: "description",
        content:
          "Learn about Travel Africa Agency's founder Mandla Candy Clive and our mission to provide authentic African experiences while supporting local communities through education.",
      },
      {
        name: "keywords",
        content:
          "About Travel Africa Agency, Mandla Candy Clive, Victoria Falls tourism, Zimbabwe travel agency, sustainable tourism",
      },
    ],
  }),
  component: About,
});

const heroStats = [
  { value: "2023", label: "Founded", sub: "Victoria Falls" },
  { value: "15,000+", label: "Travelers", sub: "Worldwide" },
  { value: "4.9/5", label: "Rating", sub: "From 2,400+ reviews" },
  { value: "2,450+", label: "Children Supported", sub: "Through Book & Pen" },
];

const valueCards = [
  {
    icon: Users,
    title: "Community First",
    description:
      "Tourism should lift communities, not extract from them. Every booking supports local families and creates opportunity where it matters most.",
    color: "text-blue-deep",
    bgColor: "bg-blue-light",
  },
  {
    icon: Compass,
    title: "Real Africa",
    description:
      "No staged villages or tourist traps. We create connections between visitors and the people who call this place home.",
    color: "text-blue-ocean",
    bgColor: "bg-blue-ocean/10",
  },
  {
    icon: GraduationCap,
    title: "Deep Knowledge",
    description:
      "Every guide is personally trained to read the bush. We teach the language of the wild, not just point at animals.",
    color: "text-blue-ocean",
    bgColor: "bg-blue-bg",
  },
];

const principles = [
  { icon: MapPin, title: "Local First", description: "Local guides, suppliers, and impact" },
  { icon: Heart, title: "Give Back", description: "Every booking supports education" },
  { icon: Compass, title: "Authentic", description: "Real experiences with real people" },
  { icon: Award, title: "Responsible", description: "Sustainable tourism practices" },
];

const founderStats = [
  { value: "15+", label: "Years in tourism" },
  { value: "1,200+", label: "Travelers guided" },
  { value: "50+", label: "Local jobs created" },
  { value: "4", label: "Countries served" },
];

function handleFounderError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
  e.currentTarget.nextElementSibling?.setAttribute("style", "display:flex");
}

function About() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="min-h-screen bg-white">
      <section className="relative h-screen min-h-[680px] flex items-center">
        <motion.div className="absolute inset-0" style={{ y }}>
          <img
            src="/photo-1577971132997-c10be9372519.avif"
            alt="Southern Africa landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />
        </motion.div>
        <div className="relative w-full">
          <div className="max-w-6xl mx-auto px-6">
            <div className="max-w-3xl">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-sm font-medium tracking-[0.3em] uppercase text-blue-300 mb-6"
              >
                Our Story
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6"
              >
                The Story
                <br />
                <span className="text-blue-300">Behind Africa</span>
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-lg md:text-xl text-white/80 max-w-xl leading-relaxed"
              >
                From the banks of the Zambezi to the world — a travel company built by locals, for travelers who want
                more than a photo.
              </motion.p>
            </div>
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 mt-24 rounded-2xl overflow-hidden"
            >
              {heroStats.map((s) => (
                <div key={s.label} className="bg-black/40 backdrop-blur-sm px-6 py-8">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{s.value}</div>
                  <div className="text-sm font-medium text-blue-300 mb-0.5">{s.label}</div>
                  <div className="text-xs text-white/50">{s.sub}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-slate-100">
                <img
                  src="/WhatsApp Image 2026-05-01 at 15.56.23.jpeg"
                  alt="Mandla Candy Clive"
                  className="w-full h-full object-cover"
                  onError={handleFounderError}
                />
                <div className="w-full h-full hidden items-center justify-center bg-slate-100">
                  <span className="text-slate-400 text-6xl font-light">MC</span>
                </div>
              </div>
              <div className="absolute bottom-4 left-4 bg-white shadow-lg rounded-xl px-4 py-3 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-blue-sky" />
                <span className="text-sm font-medium text-slate-900">Victoria Falls, Zimbabwe</span>
              </div>
            </div>
            <div>
              <p className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-400 mb-6">Founder</p>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">Mandla Candy Clive</h2>
              <div className="space-y-5 text-slate-600 leading-relaxed">
                <p>
                  Born 15 kilometers from Victoria Falls, where the Zambezi River thunders into the Batoka Gorge. Where
                  elephants cross at sunrise and the spray paints rainbows in the afternoon sky.
                </p>
                <p>
                  My uncles were among Zimbabwe&apos;s first licensed safari guides. They taught me to read the bush
                  before I could read books. To track animals by broken branches and bent grass. To understand that
                  Africa isn&apos;t a destination — it is home.
                </p>
                <p>
                  After tourism school and a decade with international operators, I watched millions flow through
                  Victoria Falls while local communities struggled. Guides paid pennies. Schools without pens. Children
                  sharing textbooks.
                </p>
                <p>
                  So I built something different.{" "}
                  <strong className="font-semibold text-slate-900">Travel Africa Agency</strong> keeps money here.
                  Employs local people. Sends every client&apos;s child to school with supplies. Because when you visit
                  Africa, you should strengthen Africa.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8 mt-12 pt-8 border-t border-slate-200">
                {founderStats.map((s) => (
                  <div key={s.label}>
                    <div className="text-3xl font-bold text-slate-900">{s.value}</div>
                    <div className="text-sm text-slate-500 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-400 mb-4">Why This Matters</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">How We Do It Differently</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {valueCards.map((v) => (
              <div key={v.title} className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100">
                <div className={`w-12 h-12 ${v.bgColor} rounded-xl flex items-center justify-center mb-6`}>
                  <v.icon size={24} className={v.color} />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{v.title}</h3>
                <p className="text-slate-600 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center mb-6">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-400 mb-4">Our Legacy</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Book &amp; Pen</h2>
          </div>
          <blockquote className="text-lg text-slate-600 text-center leading-relaxed mb-12 max-w-2xl mx-auto">
            &quot;In primary school, three of us shared one pen. I promised myself that if I ever had the chance, no
            child in my village would ever have to share again.&quot;
          </blockquote>
          <div className="bg-blue-deep rounded-2xl p-10 md:p-14 text-center text-white">
            <div className="text-5xl md:text-6xl font-bold mb-2">2,450+</div>
            <p className="text-blue-light text-lg mb-1">children received school supplies</p>
            <p className="text-white/50 text-sm mb-8">and counting</p>
            <Link
              to="/book-and-pen"
              className="inline-flex items-center gap-2 bg-white text-blue-deep px-8 py-3.5 rounded-full font-semibold hover:bg-blue-light transition-colors"
            >
              Learn more about Book &amp; Pen
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="py-24 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-sm font-semibold tracking-[0.2em] uppercase text-slate-400 mb-4">Principles</p>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">What We Stand For</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {principles.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 text-center">
                <div className="w-11 h-11 bg-blue-bg rounded-xl flex items-center justify-center mx-auto mb-4">
                  <p.icon size={20} className="text-blue-ocean" />
                </div>
                <h3 className="font-bold text-slate-900 mb-1.5">{p.title}</h3>
                <p className="text-sm text-slate-500">{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/679130222_1457138156455113_3616244668985612074_n.jpg"
            alt="African landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/30" />
        </div>
        <div className="relative max-w-3xl mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Ready for a different kind of Africa?</h2>
          <p className="text-white/70 text-lg mb-10 max-w-xl mx-auto">
            Travel with locals. Support communities. Experience the real Africa.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/explorer"
              className="bg-white text-slate-900 px-8 py-3.5 rounded-full font-semibold hover:bg-slate-100 transition-colors inline-flex items-center justify-center gap-2"
            >
              Start Planning
              <ArrowRight size={18} />
            </Link>
            <button
              onClick={() =>
                window.open(
                  "https://wa.me/263771135905?text=Hi%20Mandla%2C%20I%20have%20a%20question%20about%20traveling%20in%20Africa",
                  "_blank",
                )
              }
              className="bg-whatsapp text-white px-8 py-3.5 rounded-full font-semibold hover:opacity-90 transition-all"
            >
              Message Mandla
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
