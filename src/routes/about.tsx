import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Award, Compass, GraduationCap, Heart, MapPin, MessageCircle, Users } from "lucide-react";

import { waLink } from "@/lib/site";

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
  },
  {
    icon: Compass,
    title: "Real Africa",
    description:
      "No staged villages or tourist traps. We create connections between visitors and the people who call this place home.",
  },
  {
    icon: GraduationCap,
    title: "Deep Knowledge",
    description:
      "Every guide is personally trained to read the bush. We teach the language of the wild, not just point at animals.",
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

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function handleFounderError(e: React.SyntheticEvent<HTMLImageElement>) {
  e.currentTarget.style.display = "none";
  e.currentTarget.nextElementSibling?.setAttribute("style", "display:flex");
}

function About() {
  return (
    <div className="bg-white">
      <section className="relative flex min-h-screen items-center overflow-hidden bg-slate-900">
        <motion.div
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 16, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src="/photo-1577971132997-c10be9372519.avif"
            alt="Southern Africa landscape"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 hero-overlay" />
        </motion.div>
        <div className="relative z-10 w-full px-4 pb-16 pt-32 sm:px-6 lg:px-8">
          <div className="section">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <span className="chip border border-white/25 bg-white/10 text-white/90 backdrop-blur-sm">
                Our Story
              </span>
              <h1 className="mt-6 font-display text-5xl font-extrabold leading-[1.02] tracking-tight text-white md:text-7xl">
                The Story{" "}
                <span className="block bg-gradient-to-r from-blue-sky to-blue-light bg-clip-text text-transparent">
                  Behind Africa
                </span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 md:text-xl">
                From the banks of the Zambezi to the world — a travel company built by locals, for
                travelers who want more than a photo.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/10 md:grid-cols-4"
            >
              {heroStats.map((s) => (
                <div key={s.label} className="bg-slate-950/60 px-6 py-8 backdrop-blur-sm">
                  <div className="font-display text-3xl font-extrabold text-white md:text-4xl">{s.value}</div>
                  <div className="mt-1 text-sm font-medium text-blue-sky">{s.label}</div>
                  <div className="mt-0.5 text-xs text-white/50">{s.sub}</div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28">
        <div className="section grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="aspect-[4/5] overflow-hidden rounded-2xl bg-slate-100">
              <img
                src="/WhatsApp Image 2026-05-01 at 15.56.23.jpeg"
                alt="Mandla Candy Clive"
                className="h-full w-full object-cover"
                onError={handleFounderError}
              />
              <div className="hidden h-full w-full items-center justify-center bg-slate-100">
                <span className="text-6xl font-light text-slate-400">MC</span>
              </div>
            </div>
            <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-xl bg-white px-4 py-3 shadow-xl">
              <span className="h-2 w-2 rounded-full bg-blue-sky" />
              <span className="text-sm font-medium text-slate-900">Victoria Falls, Zimbabwe</span>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <span className="eyebrow text-blue-deep">Founder</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-slate-900 md:text-5xl">
              Mandla Candy Clive
            </h2>
            <div className="mt-6 space-y-5 leading-relaxed text-slate-600">
              <p>
                Born 15 kilometers from Victoria Falls, where the Zambezi River thunders into the
                Batoka Gorge. Where elephants cross at sunrise and the spray paints rainbows in the
                afternoon sky.
              </p>
              <p>
                My uncles were among Zimbabwe's first licensed safari guides. They taught me to read
                the bush before I could read books. To track animals by broken branches and bent
                grass. To understand that Africa isn't a destination — it is home.
              </p>
              <p>
                After tourism school and a decade with international operators, I watched millions
                flow through Victoria Falls while local communities struggled. Guides paid pennies.
                Schools without pens. Children sharing textbooks.
              </p>
              <p>
                So I built something different.{" "}
                <strong className="font-semibold text-slate-900">Travel Africa Agency</strong> keeps
                money here. Employs local people. Sends every client's child to school with supplies.
                Because when you visit Africa, you should strengthen Africa.
              </p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 border-t border-slate-100 pt-8">
              {founderStats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-3xl font-extrabold tracking-tight text-slate-900">
                    {s.value}
                  </div>
                  <div className="mt-1 text-sm text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-24">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow text-blue-deep">Why This Matters</span>
            <h2 className="section-title mt-3">How We Do It Differently</h2>
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {valueCards.map((v, i) => (
              <motion.div
                key={v.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card card-hover"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-bg text-blue-deep">
                  <v.icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-slate-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 md:py-24">
        <div className="section flex max-w-4xl flex-col items-center text-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow text-blue-deep">Our Legacy</span>
            <h2 className="section-title mt-3">Book &amp; Pen</h2>
            <blockquote className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-slate-600">
              "In primary school, three of us shared one pen. I promised myself that if I ever had
              the chance, no child in my village would ever have to share again."
            </blockquote>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-12 w-full rounded-2xl bg-blue-deep p-10 text-center text-white md:p-14"
          >
            <div className="font-display text-5xl font-extrabold md:text-6xl">2,450+</div>
            <p className="mt-2 text-lg text-blue-light">children received school supplies</p>
            <p className="mt-1 text-sm text-white/50">and counting</p>
            <Link to="/book-and-pen" className="btn-light mt-8">
              Learn more about Book &amp; Pen
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>
      </section>

      <section className="bg-slate-50 py-20 md:py-24">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow text-blue-deep">Principles</span>
            <h2 className="section-title mt-3">What We Stand For</h2>
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="card card-hover text-center"
              >
                <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-blue-bg text-blue-ocean">
                  <p.icon size={20} />
                </span>
                <h3 className="mt-4 font-display text-base font-bold text-slate-900">{p.title}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{p.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden py-24 md:py-28">
        <div className="absolute inset-0">
          <img
            src="/679130222_1457138156455113_3616244668985612074_n.jpg"
            alt="African landscape"
            className="h-full w-full object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/50 to-slate-950/40" />
        </div>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center"
        >
          <div className="section flex flex-col items-center">
            <h2 className="max-w-2xl font-display text-3xl font-extrabold tracking-tight text-white md:text-4xl">
              Ready for a different kind of Africa?
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/80">
              Travel with locals. Support communities. Experience the real Africa.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/explorer" className="btn-light">
                Start Planning
                <ArrowRight size={16} />
              </Link>
              <a
                href={waLink("Hi Mandla, I have a question about traveling in Africa.")}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={16} />
                Message Mandla
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
