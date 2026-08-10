import { createFileRoute, Link } from "@tanstack/react-router";
import { BookOpen, GraduationCap, HeartHandshake, MessageCircle, PenLine, School } from "lucide-react";

import { waLink } from "@/lib/site";
import classroom from "@/assets/classroom.jpg";
import supplies from "@/assets/supplies.jpg";
import expVillage from "@/assets/exp-village.jpg";

export const Route = createFileRoute("/book-and-pen")({
  head: () => ({
    meta: [
      { title: "Book & Pen Initiative — Travel That Supplies Classrooms | Travel Africa" },
      {
        name: "description",
        content:
          "Every Travel Africa booking sends exercise books and pens to rural schools near Victoria Falls. Visit a school in person on your trip.",
      },
      { property: "og:title", content: "The Book & Pen Initiative" },
      {
        property: "og:description",
        content: "How our safaris fund school supplies for rural classrooms in Zimbabwe.",
      },
    ],
  }),
  component: BookAndPen,
});

const impact = [
  { value: "3,200+", label: "Exercise books delivered" },
  { value: "18", label: "Partner schools" },
  { value: "1,450", label: "Pupils reached" },
  { value: "100%", label: "Delivered by hand" },
];

const steps = [
  {
    icon: BookOpen,
    title: "You book an experience",
    body: "A fixed portion of every safari, cruise or transfer goes straight into the Book & Pen fund.",
  },
  {
    icon: PenLine,
    title: "We buy locally",
    body: "Supplies are purchased from Victoria Falls stationers, keeping the money in the local economy.",
  },
  {
    icon: School,
    title: "Schools receive termly",
    body: "Head teachers tell us what each class needs; deliveries go out at the start of every term.",
  },
  {
    icon: GraduationCap,
    title: "You can come along",
    body: "Add a school visit to your itinerary and hand the books over yourself.",
  },
];

function BookAndPen() {
  return (
    <>
      <section className="relative isolate overflow-hidden">
        <img
          src={classroom}
          alt="Pupils at a rural Zimbabwean school holding new exercise books"
          width={1920}
          height={900}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="hero-overlay absolute inset-0" />
        <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
          <p className="eyebrow text-primary-foreground/85">Community Impact</p>
          <h1 className="mt-4 max-w-2xl text-4xl font-extrabold text-primary-foreground sm:text-5xl">
            The Book &amp; Pen Initiative
          </h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-primary-foreground/90 sm:text-base">
            Tourism should leave more than footprints. Every trip you take with us puts books and
            pens into the hands of children in the villages we travel through.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 gap-6 lg:grid-cols-4">
          {impact.map((i) => (
            <div key={i.label} className="rounded-2xl border border-border bg-card p-7 shadow-card">
              <dd className="font-display text-3xl font-extrabold text-primary">{i.value}</dd>
              <dt className="mt-2 text-sm text-muted-foreground">{i.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-surface py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="eyebrow text-brand">How it works</p>
          <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">Four simple steps</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <article key={s.title} className="rounded-2xl border border-border bg-card p-7 shadow-card">
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-surface-2 text-brand">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl font-extrabold text-muted-foreground/40">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-primary">Visit Schools In Person</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
              Meet the classrooms you support
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground sm:text-base">
              Guests who add a school visit spend a morning with pupils and teachers — a short lesson,
              a game of soccer, and the handover of the supplies your booking funded. Visits are
              arranged with head teachers in advance and always outside exam weeks.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Half-day visit, easily combined with a village tour",
                "Small groups only, to keep classrooms calm",
                "Bring extra supplies if you like — we'll advise what's needed",
              ].map((t) => (
                <li key={t} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <HeartHandshake className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href={waLink("I'd like to add a Book & Pen school visit to my trip.")}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-brand px-8 py-4 text-sm font-bold text-brand-foreground"
              >
                <MessageCircle className="h-4 w-4" />
                Add a school visit
              </a>
              <Link
                to="/item/$slug"
                params={{ slug: "village-school-visit" }}
                className="rounded-full border border-border bg-background px-8 py-4 text-sm font-bold"
              >
                See the tour
              </Link>
            </div>
          </div>
          <div className="grid gap-6">
            <img
              src={supplies}
              alt="Stacks of exercise books and pens ready for delivery"
              width={1200}
              height={800}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-3xl object-cover shadow-lift"
            />
            <img
              src={expVillage}
              alt="Guests walking through a village near Victoria Falls"
              width={1200}
              height={800}
              loading="lazy"
              className="aspect-[3/2] w-full rounded-3xl object-cover shadow-card"
            />
          </div>
        </div>
      </section>
    </>
  );
}
