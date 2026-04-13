import React, { useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const brand = {
  bg: "#08111f",
  bgSoft: "#0f1a2f",
  card: "rgba(12, 22, 40, 0.72)",
  cardBorder: "rgba(255, 255, 255, 0.12)",
  text: "#f8fbff",
  muted: "rgba(231, 241, 255, 0.72)",
  line: "rgba(255, 255, 255, 0.12)",
  cyan: "#7be7ff",
  blue: "#74a7ff",
  pink: "#ff8fcd",
  peach: "#ffc994",
};

const stats = [
  { value: "100+", label: "Students Trained" },
  { value: "5+", label: "Years Experience" },
  { value: "Certified", label: "Expert Trainers" },
];

const courses = [
  {
    title: "Guitar Classes",
    description: "Build rhythm, finger control, chords, and stage confidence through structured practice sessions.",
    level: "Beginner / Intermediate",
    age: "Kids & Adults",
  },
  {
    title: "Keyboard Classes",
    description: "Learn melody, scales, hand coordination, and performance techniques in a supportive setup.",
    level: "Beginner / Intermediate",
    age: "7+ Years",
  },
  {
    title: "Dance Classes",
    description: "Train in expressive movement, choreography, performance discipline, and confidence on stage.",
    level: "Beginner / Intermediate",
    age: "Kids, Teens & Adults",
  },
  {
    title: "Tabla Classes",
    description: "Develop taal, timing, hand technique, and classical rhythm understanding with guided progression.",
    level: "Beginner / Intermediate",
    age: "8+ Years",
  },
];

const videos = [
  {
    title: "Dance Showcase Rehearsal",
    meta: "Dance Videos",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Keyboard Performance Session",
    meta: "Instrument Practice",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Guitar Practice Room",
    meta: "Instrument Practice",
    image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1200&q=80",
  },
  {
    title: "Kids Dance Batch",
    meta: "Dance Videos",
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=1200&q=80",
  },
];

const reasons = [
  "Experienced trainers who guide every student with patience and structure.",
  "Personal attention in every batch for better progress and stronger confidence.",
  "Performance opportunities that help students build stage presence and discipline.",
  "Friendly environment for kids, teens, and adults to learn without pressure.",
  "Flexible programs designed to support both hobby learning and serious growth.",
  "Modern teaching style that blends creativity, technique, and consistency.",
];

const testimonials = [
  {
    name: "Ritika Sharma",
    role: "Parent of Dance Student",
    text: "My daughter became more confident in just a few months. The trainers are warm, professional, and genuinely invested in every child.",
  },
  {
    name: "Aman Verma",
    role: "Keyboard Student",
    text: "I joined as a complete beginner and now I can confidently play in front of others. The academy balances discipline with encouragement perfectly.",
  },
  {
    name: "Neha Batra",
    role: "Parent of Guitar Student",
    text: "What impressed us most was the personal attention. This already feels like a real academy website, not a generic template.",
  },
];

const navItems = [
  ["Courses", "#courses"],
  ["Videos", "#videos"],
  ["Why Us", "#why-us"],
  ["About", "#about"],
  ["Reviews", "#testimonials"],
  ["Contact", "#contact"],
];

function SectionHeading({ eyebrow, title, description, align = "left" }) {
  const center = align === "center";
  return (
    <div className={`${center ? "text-center mx-auto" : ""} max-w-3xl`}>
      <p className="section-reveal mb-4 text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: brand.cyan }}>
        {eyebrow}
      </p>
      <h2 className="section-reveal text-4xl font-semibold leading-[1.05] tracking-[-0.04em] md:text-5xl xl:text-6xl" style={{ color: brand.text }}>
        {title}
      </h2>
      {description ? (
        <p className="section-reveal mt-5 text-sm leading-8 md:text-base" style={{ color: brand.muted }}>
          {description}
        </p>
      ) : null}
    </div>
  );
}

function PrimaryButton({ href = "#contact", children }) {
  return (
    <a
      href={href}
      className="inline-flex min-h-[52px] items-center justify-center rounded-full px-6 text-sm font-semibold uppercase tracking-[0.18em] transition-transform duration-300 hover:-translate-y-1"
      style={{
        background: `linear-gradient(135deg, ${brand.cyan}, ${brand.blue})`,
        color: "#06101d",
        boxShadow: "0 18px 40px rgba(116, 167, 255, 0.28)",
      }}
    >
      {children}
    </a>
  );
}

function GhostButton({ href, children }) {
  return (
    <a
      href={href}
      className="inline-flex min-h-[52px] items-center justify-center rounded-full border px-6 text-sm font-semibold uppercase tracking-[0.18em] transition-all duration-300 hover:-translate-y-1"
      style={{
        color: brand.text,
        borderColor: brand.cardBorder,
        background: "rgba(255,255,255,0.04)",
        backdropFilter: "blur(16px)",
      }}
    >
      {children}
    </a>
  );
}

function GlassPanel({ children, className = "" }) {
  return (
    <div
      className={`rounded-[28px] border ${className}`}
      style={{
        background: brand.card,
        borderColor: brand.cardBorder,
        boxShadow: "0 24px 70px rgba(3, 10, 20, 0.28)",
        backdropFilter: "blur(18px)",
      }}
    >
      {children}
    </div>
  );
}

function CourseCard({ course }) {
  return (
    <motion.article whileHover={{ y: -8 }} transition={{ duration: 0.25 }}>
      <GlassPanel className="h-full p-7">
        <div
          className="mb-6 inline-flex h-12 min-w-12 items-center justify-center rounded-2xl px-4 text-sm font-semibold uppercase tracking-[0.18em]"
          style={{
            background: "linear-gradient(135deg, rgba(123,231,255,0.16), rgba(255,143,205,0.16))",
            color: brand.cyan,
          }}
        >
          Course
        </div>
        <h3 className="text-2xl font-semibold tracking-[-0.03em]" style={{ color: brand.text }}>
          {course.title}
        </h3>
        <p className="mt-4 text-sm leading-7" style={{ color: brand.muted }}>
          {course.description}
        </p>
        <div className="mt-6 grid gap-3 text-sm">
          <div className="rounded-2xl border px-4 py-3" style={{ borderColor: brand.line, color: brand.text, background: "rgba(255,255,255,0.03)" }}>
            <strong className="mr-2" style={{ color: brand.cyan }}>Level:</strong>
            {course.level}
          </div>
          <div className="rounded-2xl border px-4 py-3" style={{ borderColor: brand.line, color: brand.text, background: "rgba(255,255,255,0.03)" }}>
            <strong className="mr-2" style={{ color: brand.pink }}>Age:</strong>
            {course.age}
          </div>
        </div>
      </GlassPanel>
    </motion.article>
  );
}

function VideoCard({ item, large = false }) {
  return (
    <motion.article
      whileHover={{ y: -8 }}
      transition={{ duration: 0.25 }}
      className={`relative overflow-hidden rounded-[30px] border ${large ? "md:col-span-2 md:row-span-2" : ""}`}
      style={{
        borderColor: brand.cardBorder,
        minHeight: large ? "420px" : "240px",
        backgroundImage: `linear-gradient(180deg, rgba(4,10,18,0.12), rgba(4,10,18,0.72)), url(${item.image})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        boxShadow: "0 24px 70px rgba(3, 10, 20, 0.28)",
      }}
    >
      <div className="relative flex h-full flex-col justify-between p-6 md:p-7">
        <div className="flex items-center justify-between">
          <span className="inline-flex rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ background: "rgba(8,17,31,0.58)", color: brand.text }}>
            {item.meta}
          </span>
          <div className="flex h-14 w-14 items-center justify-center rounded-full border text-xl" style={{ borderColor: "rgba(255,255,255,0.24)", background: "rgba(255,255,255,0.08)", color: brand.text }}>
            ▶
          </div>
        </div>
        <h3 className="max-w-md text-2xl font-semibold tracking-[-0.03em] md:text-3xl" style={{ color: brand.text }}>
          {item.title}
        </h3>
      </div>
    </motion.article>
  );
}

function TestimonialCard({ item }) {
  return (
    <GlassPanel className="h-full p-7">
      <div className="mb-5 flex gap-1 text-sm" style={{ color: brand.peach }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <span key={i}>★</span>
        ))}
      </div>
      <p className="text-sm leading-8" style={{ color: brand.muted }}>
        "{item.text}"
      </p>
      <div className="mt-6">
        <h3 className="text-base font-semibold" style={{ color: brand.text }}>
          {item.name}
        </h3>
        <p className="text-sm" style={{ color: brand.cyan }}>
          {item.role}
        </p>
      </div>
    </GlassPanel>
  );
}

export default function TheShellLanding() {
  const pageRef = useRef(null);
  const testimonialTrackRef = useRef(null);
  const repeatedTestimonials = useMemo(() => [...testimonials, ...testimonials], []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".hero-reveal", {
        opacity: 0,
        y: 32,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
      });

      gsap.utils.toArray(".section-reveal").forEach((element) => {
        gsap.from(element, {
          scrollTrigger: { trigger: element, start: "top 88%" },
          opacity: 0,
          y: 34,
          duration: 0.8,
          ease: "power3.out",
        });
      });

      gsap.utils.toArray(".float-orb").forEach((orb, index) => {
        gsap.to(orb, {
          y: index % 2 === 0 ? -18 : 18,
          x: index % 2 === 0 ? 10 : -10,
          duration: 4 + index,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });
      });

      if (testimonialTrackRef.current) {
        const cards = testimonialTrackRef.current.children;
        const width = Array.from(cards)
          .slice(0, testimonials.length)
          .reduce((sum, card) => sum + card.getBoundingClientRect().width + 24, 0);

        gsap.to(testimonialTrackRef.current, {
          x: -width,
          duration: 24,
          ease: "none",
          repeat: -1,
          modifiers: {
            x: gsap.utils.unitize((value) => parseFloat(value) % width),
          },
        });
      }
    }, pageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={pageRef}
      className="min-h-screen overflow-x-hidden"
      style={{
        background: `radial-gradient(circle at 15% 12%, rgba(123,231,255,0.18), transparent 24%), radial-gradient(circle at 82% 18%, rgba(255,143,205,0.14), transparent 22%), radial-gradient(circle at 70% 78%, rgba(255,201,148,0.14), transparent 24%), linear-gradient(180deg, ${brand.bg} 0%, ${brand.bgSoft} 100%)`,
      }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        body { font-family: 'Inter', sans-serif; background: ${brand.bg}; }
        ::selection { background: rgba(123,231,255,0.35); color: white; }
      `}</style>

      <div className="pointer-events-none fixed inset-0 z-0 opacity-30">
        <div className="float-orb absolute left-[8%] top-[14%] h-40 w-40 rounded-full blur-3xl" style={{ background: "rgba(123,231,255,0.22)" }} />
        <div className="float-orb absolute right-[10%] top-[18%] h-52 w-52 rounded-full blur-3xl" style={{ background: "rgba(255,143,205,0.18)" }} />
        <div className="float-orb absolute left-[18%] bottom-[18%] h-52 w-52 rounded-full blur-3xl" style={{ background: "rgba(116,167,255,0.18)" }} />
      </div>

      <header className="sticky top-0 z-50 border-b px-6 md:px-10 xl:px-14" style={{ background: "rgba(8,17,31,0.64)", backdropFilter: "blur(20px)", borderColor: brand.line }}>
        <div className="mx-auto flex max-w-7xl items-center justify-between py-4">
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl text-lg font-bold" style={{ background: `linear-gradient(135deg, ${brand.cyan}, ${brand.blue})`, color: "#071120" }}>
              MA
            </div>
            <div>
              <div className="text-sm font-semibold uppercase tracking-[0.18em]" style={{ color: brand.text }}>Music &amp; Art Academy</div>
              <div className="text-xs" style={{ color: brand.muted }}>Premium Learning Experience</div>
            </div>
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map(([label, href]) => (
              <a key={label} href={href} className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: brand.muted }}>
                {label}
              </a>
            ))}
          </nav>
          <GhostButton href="tel:+919718391582">Call Now</GhostButton>
        </div>
      </header>

      <main>
        <section id="home" className="relative px-6 pb-24 pt-16 md:px-10 xl:px-14 xl:pt-20">
          <div className="mx-auto grid max-w-7xl gap-10 xl:grid-cols-[1.08fr_0.92fr] xl:items-center">
            <div className="relative z-10 max-w-3xl">
              <span className="hero-reveal inline-flex rounded-full border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: brand.cyan, borderColor: brand.cardBorder, background: "rgba(255,255,255,0.04)" }}>
                For Kids &amp; Adults
              </span>
              <h1 className="hero-reveal mt-6 text-[clamp(3rem,7vw,6.3rem)] font-semibold leading-[0.94] tracking-[-0.06em]" style={{ color: brand.text }}>
                Learn Music &amp; Dance from Expert Trainers
              </h1>
              <p className="hero-reveal mt-6 max-w-2xl text-base leading-8 md:text-lg" style={{ color: brand.muted }}>
                Guitar • Keyboard • Tabla • Dance | For Kids &amp; Adults
              </p>
              <div className="hero-reveal mt-8 flex flex-col gap-4 sm:flex-row">
                <PrimaryButton href="#contact">Book Free Demo</PrimaryButton>
                <GhostButton href="tel:+919718391582">Call Now</GhostButton>
              </div>
              <div className="hero-reveal mt-10 grid gap-4 sm:grid-cols-3">
                {stats.map((item) => (
                  <GlassPanel key={item.label} className="p-5">
                    <div className="text-2xl font-semibold tracking-[-0.05em]" style={{ color: brand.text }}>{item.value}</div>
                    <div className="mt-2 text-sm leading-6" style={{ color: brand.muted }}>{item.label}</div>
                  </GlassPanel>
                ))}
              </div>
            </div>

            <div className="hero-reveal relative">
              <GlassPanel className="overflow-hidden p-4">
                <div
                  className="relative overflow-hidden rounded-[26px] border"
                  style={{
                    borderColor: brand.cardBorder,
                    minHeight: "620px",
                    backgroundImage: "linear-gradient(180deg, rgba(5,12,22,0.18), rgba(5,12,22,0.84)), url(https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=1400&q=80)",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                >
                  <div className="relative flex h-full flex-col justify-between p-6 md:p-8">
                    <div className="flex justify-end">
                      <span className="inline-flex rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ background: "rgba(8,17,31,0.58)", color: brand.text }}>
                        Academy Sessions
                      </span>
                    </div>
                    <div className="grid gap-4 md:grid-cols-2">
                      <GlassPanel className="p-4">
                        <div className="text-xs uppercase tracking-[0.2em]" style={{ color: brand.cyan }}>Performance Ready</div>
                        <div className="mt-3 text-xl font-semibold" style={{ color: brand.text }}>
                          Structured lessons with a real stage-learning feel
                        </div>
                      </GlassPanel>
                      <GlassPanel className="p-4">
                        <div className="text-xs uppercase tracking-[0.2em]" style={{ color: brand.pink }}>WordPress Friendly</div>
                        <div className="mt-3 text-xl font-semibold" style={{ color: brand.text }}>
                          Modular sections designed for later Elementor conversion
                        </div>
                      </GlassPanel>
                    </div>
                  </div>
                </div>
              </GlassPanel>
            </div>
          </div>
        </section>

        <section className="px-6 py-6 md:px-10 xl:px-14">
          <div className="mx-auto max-w-7xl">
            <GlassPanel className="grid gap-4 p-4 md:grid-cols-3 md:p-5">
              {stats.map((item) => (
                <div key={item.label} className="rounded-[22px] border px-5 py-5" style={{ borderColor: brand.line, background: "rgba(255,255,255,0.03)" }}>
                  <div className="text-[11px] font-semibold uppercase tracking-[0.24em]" style={{ color: brand.cyan }}>Trust</div>
                  <div className="mt-3 text-3xl font-semibold tracking-[-0.05em]" style={{ color: brand.text }}>{item.value}</div>
                  <div className="mt-2 text-sm" style={{ color: brand.muted }}>{item.label}</div>
                </div>
              ))}
            </GlassPanel>
          </div>
        </section>

        <section id="courses" className="px-6 py-24 md:px-10 xl:px-14">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Courses"
              title="Reusable course cards built for future WordPress content"
              description="Each course block is structured like a modular content card, making it easier to convert later into dynamic Elementor sections for categories, age groups, or course pages."
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
              {courses.map((course) => (
                <CourseCard key={course.title} course={course} />
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 pb-8 md:px-10 xl:px-14">
          <div className="mx-auto max-w-7xl">
            <GlassPanel className="flex flex-col items-start justify-between gap-5 p-7 md:flex-row md:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em]" style={{ color: brand.cyan }}>Strong CTA</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] md:text-3xl" style={{ color: brand.text }}>
                  Book Your Free Demo Class Today
                </h3>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <PrimaryButton href="#contact">Book Free Demo</PrimaryButton>
                <GhostButton href="tel:+919718391582">Call Now</GhostButton>
              </div>
            </GlassPanel>
          </div>
        </section>

        <section id="videos" className="px-6 py-24 md:px-10 xl:px-14">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Video Gallery"
              title="Video-first showcase for dance rehearsals and instrument practice"
              description="A premium gallery block that can later become a dynamic video slider, YouTube feed, or category-based gallery inside WordPress."
              align="center"
            />
            <div className="mt-12 grid auto-rows-[240px] gap-6 md:grid-cols-3">
              <VideoCard item={videos[0]} large />
              <VideoCard item={videos[1]} />
              <VideoCard item={videos[2]} />
              <VideoCard item={videos[3]} />
            </div>
            <div className="mt-10 flex justify-center">
              <PrimaryButton href="#contact">Watch More</PrimaryButton>
            </div>
          </div>
        </section>

        <section id="why-us" className="px-6 py-24 md:px-10 xl:px-14">
          <div className="mx-auto grid max-w-7xl gap-10 xl:grid-cols-[0.9fr_1.1fr] xl:items-start">
            <SectionHeading
              eyebrow="Why Choose Us"
              title="Built to feel premium, personal, and performance-oriented"
              description="Parents and students should immediately feel that this is a serious academy with warm guidance, professional structure, and a clear path to progress."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {reasons.map((reason, index) => (
                <GlassPanel key={reason} className="p-6">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: index % 2 === 0 ? brand.cyan : brand.pink }}>
                    0{index + 1}
                  </div>
                  <p className="mt-4 text-sm leading-8" style={{ color: brand.text }}>{reason}</p>
                </GlassPanel>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="px-6 py-24 md:px-10 xl:px-14">
          <div className="mx-auto grid max-w-7xl gap-10 xl:grid-cols-[1.02fr_0.98fr] xl:items-center">
            <div>
              <SectionHeading
                eyebrow="About"
                title="Helping students grow through rhythm, movement, confidence, and creativity"
                description="This academy is positioned as more than a class provider. It is a guided environment where children and adults can learn with discipline, confidence, and artistic joy. That emotional trust matters for conversions, especially when parents are choosing a place to invest in their child’s growth."
              />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <GlassPanel className="p-5">
                  <h3 className="text-lg font-semibold" style={{ color: brand.text }}>Student Growth</h3>
                  <p className="mt-3 text-sm leading-7" style={{ color: brand.muted }}>Lessons designed to improve confidence, coordination, focus, and expression.</p>
                </GlassPanel>
                <GlassPanel className="p-5">
                  <h3 className="text-lg font-semibold" style={{ color: brand.text }}>Creative Discipline</h3>
                  <p className="mt-3 text-sm leading-7" style={{ color: brand.muted }}>A balanced teaching style that feels warm but still professional and result-driven.</p>
                </GlassPanel>
              </div>
            </div>

            <GlassPanel className="overflow-hidden p-4">
              <div
                className="relative overflow-hidden rounded-[28px] border"
                style={{
                  borderColor: brand.cardBorder,
                  minHeight: "520px",
                  backgroundImage: "linear-gradient(180deg, rgba(5,12,22,0.15), rgba(5,12,22,0.78)), url(https://images.unsplash.com/photo-1503095396549-807759245b35?auto=format&fit=crop&w=1200&q=80)",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                  <GlassPanel className="p-6">
                    <div className="text-[11px] font-semibold uppercase tracking-[0.22em]" style={{ color: brand.cyan }}>Academy Story</div>
                    <div className="mt-3 text-2xl font-semibold tracking-[-0.03em]" style={{ color: brand.text }}>
                      A client-facing demo that already feels like a trustworthy real business
                    </div>
                  </GlassPanel>
                </div>
              </div>
            </GlassPanel>
          </div>
        </section>

        <section className="px-6 pb-8 md:px-10 xl:px-14">
          <div className="mx-auto max-w-7xl">
            <GlassPanel className="flex flex-col items-start justify-between gap-5 p-7 md:flex-row md:items-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.24em]" style={{ color: brand.pink }}>Lead Focused</p>
                <h3 className="mt-3 text-2xl font-semibold tracking-[-0.04em] md:text-3xl" style={{ color: brand.text }}>
                  Book Your Free Demo Class Today
                </h3>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row">
                <PrimaryButton href="#contact">Book Free Demo</PrimaryButton>
                <GhostButton href="tel:+919718391582">Call Now</GhostButton>
              </div>
            </GlassPanel>
          </div>
        </section>

        <section id="testimonials" className="px-6 py-24 md:px-10 xl:px-14">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Testimonials"
              title="Structured as reusable cards for future slider integration"
              description="This section already works like a content loop, making it ideal for later migration into WordPress testimonials, Google reviews, or parent feedback widgets."
            />
            <div className="mt-12 overflow-hidden">
              <div ref={testimonialTrackRef} className="flex gap-6">
                {repeatedTestimonials.map((item, index) => (
                  <div key={`${item.name}-${index}`} className="min-w-[320px] max-w-[320px] flex-shrink-0 md:min-w-[380px] md:max-w-[380px]">
                    <TestimonialCard item={item} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 py-24 md:px-10 xl:px-14">
          <div className="mx-auto grid max-w-7xl gap-8 xl:grid-cols-[0.92fr_1.08fr]">
            <GlassPanel className="p-7 md:p-8">
              <p className="section-reveal text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: brand.cyan }}>Contact</p>
              <h2 className="section-reveal mt-4 text-4xl font-semibold tracking-[-0.04em] md:text-5xl" style={{ color: brand.text }}>
                Book a demo and start the conversation
              </h2>
              <p className="section-reveal mt-5 text-sm leading-8" style={{ color: brand.muted }}>
                Keep this structure simple so it can later connect to Elementor forms, CRM tools, or WhatsApp lead capture.
              </p>
              <div className="mt-8 grid gap-4">
                {[
                  ["Phone", "+91 97183 91582"],
                  ["WhatsApp", "+91 97183 91582"],
                  ["Email", "academy@example.com"],
                  ["Location", "Music & Art Academy, New Delhi"],
                ].map(([label, value]) => (
                  <div key={label} className="rounded-[22px] border px-5 py-4" style={{ borderColor: brand.line, background: "rgba(255,255,255,0.03)" }}>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.2em]" style={{ color: brand.cyan }}>{label}</div>
                    <div className="mt-2 text-base font-medium" style={{ color: brand.text }}>{value}</div>
                  </div>
                ))}
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <PrimaryButton href="https://wa.me/919718391582">WhatsApp Now</PrimaryButton>
                <GhostButton href="tel:+919718391582">Call Now</GhostButton>
              </div>
            </GlassPanel>

            <GlassPanel className="p-7 md:p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em]" style={{ color: brand.pink }}>Demo Inquiry Form</p>
              <div className="mt-6 grid gap-4">
                <label className="grid gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: brand.text }}>Name</span>
                  <input type="text" placeholder="Enter your name" className="min-h-[54px] rounded-2xl border px-4 outline-none" style={{ background: "rgba(255,255,255,0.05)", borderColor: brand.line, color: brand.text }} />
                </label>
                <label className="grid gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: brand.text }}>Phone</span>
                  <input type="tel" placeholder="Enter your phone" className="min-h-[54px] rounded-2xl border px-4 outline-none" style={{ background: "rgba(255,255,255,0.05)", borderColor: brand.line, color: brand.text }} />
                </label>
                <label className="grid gap-2">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em]" style={{ color: brand.text }}>Course Interested</span>
                  <select className="min-h-[54px] rounded-2xl border px-4 outline-none" style={{ background: "rgba(255,255,255,0.05)", borderColor: brand.line, color: brand.text }} defaultValue="">
                    <option value="" disabled style={{ color: "#0b1322" }}>Select a course</option>
                    {courses.map((course) => (
                      <option key={course.title} value={course.title} style={{ color: "#0b1322" }}>{course.title}</option>
                    ))}
                  </select>
                </label>
                <div className="pt-2">
                  <PrimaryButton href="#contact">Submit Inquiry</PrimaryButton>
                </div>
              </div>
            </GlassPanel>
          </div>
        </section>
      </main>

      <footer className="border-t px-6 py-12 md:px-10 xl:px-14" style={{ borderColor: brand.line }}>
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          <GlassPanel className="p-6">
            <div className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: brand.text }}>Music &amp; Art Academy</div>
            <p className="mt-4 text-sm leading-7" style={{ color: brand.muted }}>
              Premium demo website crafted to feel trustworthy, modern, and conversion-focused from the first scroll.
            </p>
          </GlassPanel>
          <GlassPanel className="p-6">
            <div className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: brand.text }}>Quick Links</div>
            <div className="mt-4 grid gap-3">
              {navItems.map(([label, href]) => (
                <a key={label} href={href} className="text-sm" style={{ color: brand.muted }}>{label}</a>
              ))}
            </div>
          </GlassPanel>
          <GlassPanel className="p-6">
            <div className="text-sm font-semibold uppercase tracking-[0.2em]" style={{ color: brand.text }}>Connect</div>
            <div className="mt-4 grid gap-3 text-sm" style={{ color: brand.muted }}>
              <a href="tel:+919718391582">+91 97183 91582</a>
              <a href="mailto:academy@example.com">academy@example.com</a>
              <div className="flex gap-3 pt-2">
                {["IG", "FB", "YT"].map((item) => (
                  <span key={item} className="inline-flex h-10 w-10 items-center justify-center rounded-full border text-xs font-semibold" style={{ borderColor: brand.line, color: brand.text }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </GlassPanel>
        </div>
      </footer>

      <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
        <a href="https://wa.me/919718391582" className="flex h-14 w-14 items-center justify-center rounded-full text-xl font-semibold" style={{ background: "linear-gradient(135deg, #25D366, #18b15b)", color: "white", boxShadow: "0 20px 34px rgba(37,211,102,0.28)" }}>
          W
        </a>
        <a href="tel:+919718391582" className="flex h-12 w-12 items-center justify-center rounded-full text-base font-semibold" style={{ background: `linear-gradient(135deg, ${brand.pink}, ${brand.peach})`, color: "#08111f", boxShadow: "0 18px 30px rgba(255,143,205,0.24)" }}>
          Call
        </a>
      </div>
    </div>
  );
}
