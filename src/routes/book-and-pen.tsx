import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, BookOpen, Heart, MessageCircle, ShieldCheck, Target, TrendingUp, Users } from "lucide-react";

import { waLink } from "@/lib/site";

export const Route = createFileRoute("/book-and-pen")({
  head: () => ({
    meta: [
      { title: "Book & Pen - Community Impact Program | Travel Africa" },
      {
        name: "description",
        content:
          "Travel Africa's Book & Pen community program: every booking provides essential school supplies directly to rural communities. Visit schools in person, meet students, and see the impact.",
      },
    ],
  }),
  component: BookAndPen,
});

const pillars = [
  {
    title: "Direct Impact",
    description: "Every booking provides essential school supplies directly to rural communities",
    icon: Target,
    stats: "2,450+ Students",
  },
  {
    title: "Transparent Giving",
    description: "Visit schools, meet students, and see exactly how your contribution helps",
    icon: ShieldCheck,
    stats: "14 Schools",
  },
  {
    title: "Sustainable Support",
    description: "Building long-term educational opportunities through consistent community partnerships",
    icon: TrendingUp,
    stats: "8+ Years",
  },
];

const visitPoints = [
  "Authentic cultural exchange",
  "Direct hand-over of supplies",
  "Transparent tracking of every contribution",
  "No voluntourism — just real support",
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

function BookAndPen() {
  return (
    <div>
      <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-slate-900">
        <motion.div
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 16, ease: "easeOut" }}
          className="absolute inset-0"
        >
          <img
            src="/Gambian classroom.jpg"
            className="h-full w-full object-cover"
            alt=""
            loading="eager"
          />
          <div className="absolute inset-0 hero-overlay" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 px-4 pb-16 pt-28 sm:px-6 lg:px-8"
        >
          <div className="section flex flex-col items-center text-center">
            <span className="chip border border-white/25 bg-white/10 text-white/90 backdrop-blur-sm">
              <Heart size={13} />
              Community Impact Program
            </span>
            <h1 className="mt-6 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Every Book, Every Pen,
              <span className="block bg-gradient-to-r from-blue-sky to-blue-light bg-clip-text text-transparent">
                Every Booking.
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/85">
              Travel Africa Agency was founded with a dual purpose: to showcase the beauty of Africa
              and to ensure that travel directly benefits the education of local children.
            </p>
          </div>
        </motion.div>
      </section>

      <section className="py-20">
        <div className="section">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow text-blue-deep">How We Give Back</span>
            <h2 className="section-title mt-3">Our Three Pillars of Impact</h2>
            <p className="section-lead">
              Every booking creates educational opportunities for children in rural communities.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {pillars.map((p, i) => (
              <motion.div
                key={p.title}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={fadeUp}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card card-hover flex flex-col items-start text-left"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-deep text-white">
                  <p.icon size={22} />
                </span>
                <h3 className="mt-5 font-display text-xl font-bold text-slate-900">{p.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{p.description}</p>
                <div className="mt-5 w-full border-t border-slate-100 pt-4">
                  <span className="font-display text-lg font-extrabold text-blue-deep">{p.stats}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="section grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="eyebrow text-blue-deep">See It First-hand</span>
            <h2 className="section-title mt-3">
              Visit Schools <span className="text-blue-deep">In Person</span>
            </h2>
            <p className="section-lead">
              We don't just send money. We invite you (if you choose) to visit one of our partner
              schools during your trip. Hand over the supplies yourself, meet the teachers, and see
              the impact first-hand.
            </p>
            <ul className="mt-8 space-y-3">
              {visitPoints.map((point) => (
                <li key={point} className="flex items-start gap-3 text-slate-700">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100">
                    <ShieldCheck size={12} className="text-emerald-600" />
                  </span>
                  {point}
                </li>
              ))}
            </ul>
            <Link to="/explorer" search={{ category: "village" }} className="btn-primary mt-8">
              Book a Village or School Visit
              <ArrowRight size={16} />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="aspect-square overflow-hidden rounded-2xl shadow-xl">
              <img
                src="/Donate or Collect School (and Office) Supplies.jpg"
                className="h-full w-full object-cover"
                alt="School supplies donation"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 max-w-xs rounded-xl border border-slate-100 bg-white p-5 shadow-xl sm:-left-6">
              <div className="flex items-center gap-1.5 text-blue-deep">
                <BookOpen size={14} />
                <span className="text-sm font-semibold">The Miller Family, USA</span>
              </div>
              <p className="mt-2 font-display text-sm leading-relaxed text-slate-700">
                "It was the highlight of our 2-week trip."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-20 text-center">
        <div className="section mx-auto flex max-w-3xl flex-col items-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
          >
            <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-bg text-blue-deep">
              <Users size={30} />
            </span>
            <h2 className="section-title mt-6">Become an Impact Ambassador</h2>
            <p className="section-lead">
              Schools, churches, and corporate groups can join our partnership program to adopt a
              school long-term. We provide quarterly reports and assist with logistics for large-scale
              equipment donations.
            </p>
            <a
              href={waLink("Hi Mandla, I want to learn more about the Book & Pen partnership program.")}
              target="_blank"
              rel="noreferrer"
              className="btn-primary mt-8"
            >
              Enquire about Corporate Partnerships
            </a>
          </motion.div>
        </div>
      </section>

      <section className="relative overflow-hidden py-20 md:py-24">
        <div className="absolute inset-0">
          <img
            src="/Charity Gifts Catalog.jpg"
            className="h-full w-full object-cover"
            alt="Charity Gifts Catalog"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/50 to-slate-950/60" />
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
              Make a Difference Through Travel
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/85">
              Join our Book &amp; Pen program. Every booking helps provide education for children in
              local communities.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link to="/explorer" className="btn-light">
                Start Planning Your Trip
                <ArrowRight size={16} />
              </Link>
              <a
                href={waLink("Hi Mandla, I want to learn more about the Book & Pen program.")}
                target="_blank"
                rel="noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle size={16} />
                Learn About Book &amp; Pen
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
