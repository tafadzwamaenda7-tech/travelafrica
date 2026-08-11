import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowRight, Heart, ShieldCheck, Target, TrendingUp, Users } from "lucide-react";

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
    color: "bg-blue-500",
  },
  {
    title: "Transparent Giving",
    description: "Visit schools, meet students, and see exactly how your contribution helps",
    icon: ShieldCheck,
    stats: "14 Schools",
    color: "bg-blue-600",
  },
  {
    title: "Sustainable Support",
    description: "Building long-term educational opportunities through consistent community partnerships",
    icon: TrendingUp,
    stats: "8+ Years",
    color: "bg-blue-700",
  },
];

const visitPoints = [
  "Authentic cultural exchange",
  "Direct hand-over of supplies",
  "Transparent tracking of every contribution",
  "No voluntourism -- just real support",
];

function BookAndPen() {
  return (
    <div className="min-h-screen">
      <section className="relative pt-40 pb-32 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=2070&auto=format&fit=crop"
            className="w-full h-full object-cover"
            alt=""
          />
          <div className="absolute inset-0 bg-black/60" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-white/10 backdrop-blur-sm text-white rounded-full text-sm font-medium mb-6 border border-white/20">
              <Heart size={14} /> Community Impact Program
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
              <span className="block">Every Book, Every Pen,</span>
              <span className="block text-blue-300">Every Booking.</span>
            </h1>
            <p className="text-xl text-white/80 max-w-2xl mx-auto leading-relaxed">
              Travel Africa Agency was founded with a dual purpose: to showcase the beauty of Africa and to ensure that
              travel directly benefits the education of local children.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-gray-900 mb-4"
          >
            Our Three Pillars of Impact
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600 max-w-3xl mx-auto"
          >
            Every booking creates educational opportunities for children in rural communities
          </motion.p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              className="text-center"
            >
              <div className={`${p.color} rounded-2xl p-8 text-white shadow-lg`}>
                <div className="text-white mb-4 flex justify-center">
                  <p.icon size={32} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{p.title}</h3>
                <p className="text-white/90 leading-relaxed">{p.description}</p>
                <div className="text-lg font-bold text-white mt-4">{p.stats}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="bg-gray-50 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl font-bold text-gray-900">
                Visit Schools <span className="text-blue-600">In Person</span>
              </h2>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-lg text-gray-600 leading-relaxed"
            >
              We don't just send money. We invite you (if you choose) to visit one of our partner schools during your
              trip. Hand over the supplies yourself, meet the teachers, and see the impact first-hand.
            </motion.p>
            <div className="space-y-3">
              {visitPoints.map((point, i) => (
                <motion.div
                  key={point}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + i * 0.1, duration: 0.4 }}
                  className="flex items-center gap-3 text-gray-700"
                >
                  <ShieldCheck size={20} className="text-blue-600 flex-shrink-0" />
                  <span>{point}</span>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <Link
                to="/explorer"
                search={{ category: "village" }}
                className="inline-flex items-center gap-2 bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:bg-blue-700 transition-colors"
              >
                Book a Village or School Visit
                <ArrowRight size={18} />
              </Link>
            </motion.div>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-square rounded-2xl overflow-hidden shadow-xl">
              <img
                src="/Donate or Collect School (and Office) Supplies.jpg"
                className="w-full h-full object-cover"
                alt="School supplies donation"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-lg max-w-xs border border-gray-100">
              <div className="text-2xl font-bold text-blue-600 mb-1">&quot;It was the highlight of our 2-week trip.&quot;</div>
              <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">The Miller Family, USA</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="py-24 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-8"
        >
          <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mx-auto text-white shadow-lg">
            <Users size={32} />
          </div>
        </motion.div>
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl font-bold text-gray-900 mb-6"
        >
          Become an Impact Ambassador
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-gray-600 leading-relaxed mb-8"
        >
          Schools, churches, and corporate groups can join our partnership program to adopt a school long-term. We
          provide quarterly reports and assist with logistics for large-scale equipment donations.
        </motion.p>
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="bg-blue-600 text-white px-10 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-blue-700 transition-colors"
        >
          Enquire about Corporate Partnerships
        </motion.button>
      </section>

      <section className="relative py-20 text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/Charity Gifts Catalog.jpg"
            className="w-full h-full object-cover"
            alt="Charity Gifts Catalog"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
        </div>
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Make a Difference Through Travel</h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Join our Book &amp; Pen program. Every booking helps provide education for children in local communities.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/explorer"
                className="inline-flex items-center justify-center bg-white text-gray-900 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
              >
                Start Planning Your Trip
              </Link>
              <button
                onClick={() =>
                  window.open(
                    "https://wa.me/263771135905?text=Hi%20Mandla%2C%20I%20want%20to%20learn%20more%20about%20the%20Book%20%26%20Pen%20program",
                    "_blank",
                  )
                }
                className="inline-flex items-center justify-center bg-blue-600 text-white px-8 py-4 rounded-xl font-semibold hover:bg-blue-700 transition-colors"
              >
                Learn About Book &amp; Pen
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
