/**
 * THE SHELL — Luxury Salon Landing Page
 * 2026-era Neo-Minimalist Digital Experience
 *
 * Stack: React + Tailwind CSS + Framer Motion + GSAP + React Three Fiber
 *
 * PRODUCTION NOTE:
 * Install dependencies before use:
 *   npm install framer-motion @react-spring/three @react-three/fiber
 *         @react-three/drei three gsap @gsap/react
 *
 * For your Blender model, replace the <ShellModel /> placeholder
 * with: <primitive object={gltf.scene} /> using useGLTF('/shell.glb')
 */

import React, {
  useRef, useEffect, useState, useCallback, Suspense,
} from "react";
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, MeshDistortMaterial, Sphere, OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ─────────────────────────────────────────────
   DESIGN TOKENS
───────────────────────────────────────────── */
const tokens = {
  sand:        "#F5EFE0",
  sandLight:   "#FAF7F2",
  sandDark:    "#E8DFC8",
  teal:        "#5BA8A0",
  tealLight:   "#7EC8C0",
  tealDark:    "#3D8880",
  gold:        "#C9A84C",
  goldLight:   "#E2C97E",
  goldDark:    "#A07830",
  charcoal:    "#1A1A18",
  smoke:       "#2C2C28",
};

/* ─────────────────────────────────────────────
   CUSTOM CURSOR
───────────────────────────────────────────── */
function CustomCursor() {
  const cursorRef  = useRef(null);
  const followerRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const fol = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const move = (e) => { pos.current = { x: e.clientX, y: e.clientY }; };
    window.addEventListener("mousemove", move);

    let raf;
    const animate = () => {
      fol.current.x += (pos.current.x - fol.current.x) * 0.12;
      fol.current.y += (pos.current.y - fol.current.y) * 0.12;
      if (cursorRef.current) {
        cursorRef.current.style.transform  = `translate(${pos.current.x - 4}px,${pos.current.y - 4}px)`;
      }
      if (followerRef.current) {
        followerRef.current.style.transform = `translate(${fol.current.x - 18}px,${fol.current.y - 18}px)`;
      }
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, []);

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full pointer-events-none z-[9999] mix-blend-difference"
        style={{ background: tokens.gold }}
      />
      <div
        ref={followerRef}
        className="fixed top-0 left-0 w-9 h-9 rounded-full pointer-events-none z-[9998] border"
        style={{ borderColor: tokens.teal, opacity: 0.6 }}
      />
    </>
  );
}

/* ─────────────────────────────────────────────
   3D SHELL PLACEHOLDER
   Replace <ShellGeometry /> with your GLTF model:
   const { scene } = useGLTF('/shell.glb')
   return <primitive object={scene} />
───────────────────────────────────────────── */
function ShellGeometry({ mouse }) {
  const meshRef   = useRef(null);
  const groupRef  = useRef(null);
  const { size }  = useThree();
  const isMobile  = size.width < 768;

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    // Slow idle rotation
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.18;
      meshRef.current.rotation.x = Math.sin(t * 0.12) * 0.08;
    }

    // Mouse-tracking tilt for desktop
    if (groupRef.current && !isMobile) {
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x, mouse.current.y * 0.3, 0.05
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y, mouse.current.x * 0.4, 0.05
      );
    }
  });

  const scale = isMobile ? 0.75 : 1;

  return (
    <group ref={groupRef} scale={scale}>
      {/* Core pearlescent shell body */}
      <mesh ref={meshRef} castShadow>
        <torusKnotGeometry args={[1, 0.35, 200, 32, 3, 5]} />
        <MeshDistortMaterial
          color="#C9A84C"
          emissive="#5BA8A0"
          emissiveIntensity={0.15}
          metalness={0.85}
          roughness={0.1}
          distort={0.18}
          speed={1.2}
          iridescence={1}
          iridescenceIOR={1.4}
          clearcoat={1}
          clearcoatRoughness={0.05}
          envMapIntensity={2.2}
        />
      </mesh>

      {/* Floating pearl accent */}
      <Sphere args={[0.22, 64, 64]} position={[1.8, 0.6, 0.4]}>
        <MeshDistortMaterial
          color="#FAF7F2"
          metalness={0.9}
          roughness={0.05}
          distort={0.05}
          speed={0.8}
          envMapIntensity={3}
        />
      </Sphere>

      <Sphere args={[0.12, 32, 32]} position={[-1.6, -0.5, 0.3]}>
        <MeshDistortMaterial
          color="#7EC8C0"
          metalness={0.8}
          roughness={0.08}
          distort={0.04}
          envMapIntensity={2}
        />
      </Sphere>

      {/* Rim light disc */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -1.6, 0]}>
        <ringGeometry args={[1.4, 2.2, 64]} />
        <meshBasicMaterial color={tokens.gold} transparent opacity={0.08} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function Scene({ mouse }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[5, 8, 5]} intensity={1.6} color={tokens.goldLight} castShadow />
      <pointLight position={[-4, 2, -3]} intensity={1.2} color={tokens.teal} />
      <pointLight position={[3, -3, 2]}  intensity={0.6} color={tokens.sandDark} />
      <Suspense fallback={null}>
        <Environment preset="studio" />
        <ShellGeometry mouse={mouse} />
      </Suspense>
    </>
  );
}

/* ─────────────────────────────────────────────
   MAGNETIC BUTTON
───────────────────────────────────────────── */
function MagneticButton({ children, className = "", onClick, href, style = {} }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const cx = rect.left + rect.width  / 2;
    const cy = rect.top  + rect.height / 2;
    setPos({ x: (e.clientX - cx) * 0.35, y: (e.clientY - cy) * 0.35 });
  };

  const handleLeave = () => setPos({ x: 0, y: 0 });

  const Tag = href ? "a" : "button";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: "spring", stiffness: 200, damping: 18 }}
      className="inline-block"
    >
      <Tag
        href={href}
        onClick={onClick}
        className={className}
        style={style}
      >
        <motion.span
          className="block"
          whileTap={{ scale: 0.94 }}
          transition={{ type: "spring", stiffness: 400, damping: 25 }}
        >
          {children}
        </motion.span>
      </Tag>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   GLASS CARD
───────────────────────────────────────────── */
function GlassCard({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={{ opacity: 1, y: 0,  scale: 1 }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={`rounded-2xl p-5 ${className}`}
      style={{
        background:     "rgba(245,239,224,0.10)",
        backdropFilter: "blur(18px) saturate(160%)",
        WebkitBackdropFilter: "blur(18px) saturate(160%)",
        border:  "1px solid rgba(201,168,76,0.22)",
        boxShadow: "0 8px 40px rgba(0,0,0,0.22), inset 0 1px 0 rgba(245,239,224,0.15)",
      }}
    >
      {children}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   SECTION: SERVICES
───────────────────────────────────────────── */
const services = [
  { icon: "✦", title: "Signature Cuts",      desc: "Precision artistry tailored to your bone structure and lifestyle." },
  { icon: "◈", title: "Pearl Treatments",    desc: "Hydration rituals sourced from marine botanicals and rare clays." },
  { icon: "⬡", title: "Colour Alchemy",      desc: "Balayage, glossing & toning crafted under master colourists." },
  { icon: "◎", title: "Bridal Atelier",      desc: "Curated bridal packages with a private consultation suite." },
];

function ServiceCard({ service, index }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative p-7 rounded-2xl cursor-default overflow-hidden"
      style={{
        background:     hovered ? "rgba(91,168,160,0.08)" : "rgba(245,239,224,0.04)",
        border:  `1px solid ${hovered ? "rgba(201,168,76,0.4)" : "rgba(245,239,224,0.1)"}`,
        transition: "background 0.4s, border-color 0.4s",
      }}
    >
      <motion.div
        className="absolute inset-0 rounded-2xl"
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        style={{
          background: "radial-gradient(circle at 50% 0%, rgba(201,168,76,0.07), transparent 70%)",
        }}
      />
      <p className="text-2xl mb-4" style={{ color: tokens.gold }}>{service.icon}</p>
      <h3
        className="text-lg font-light mb-2 tracking-widest uppercase"
        style={{ color: tokens.sand, fontFamily: "'Cormorant Garamond', 'Georgia', serif", fontSize: "1.05rem" }}
      >
        {service.title}
      </h3>
      <p className="text-sm leading-relaxed" style={{ color: "rgba(245,239,224,0.5)", fontFamily: "'DM Sans', sans-serif" }}>
        {service.desc}
      </p>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   SECTION: REVIEWS
───────────────────────────────────────────── */
const reviews = [
  { name: "Priya M.",    text: "Walked out feeling like a completely different person. The attention to detail is unreal.", stars: 5 },
  { name: "Rahul S.",    text: "The ambience alone is worth the visit. Best hair colour I've ever had — bar none.", stars: 5 },
  { name: "Ananya K.",   text: "Bridal package was flawless. My entire family now goes here exclusively.", stars: 5 },
];

/* ─────────────────────────────────────────────
   KINETIC TITLE COMPONENT
───────────────────────────────────────────── */
function KineticTitle({ scrollY }) {
  const scale = useTransform(scrollY, [0, 400], [1, 2.6]);
  const opacity = useTransform(scrollY, [0, 320], [1, 0.06]);
  const blur = useTransform(scrollY, [0, 400], [0, 8]);

  return (
    <motion.h1
      style={{
        scale,
        opacity,
        filter: useTransform(blur, (v) => `blur(${v}px)`),
        fontFamily: "'Cormorant Garamond', 'Georgia', serif",
        color: tokens.sand,
        letterSpacing: "0.22em",
        lineHeight: 1,
        userSelect: "none",
        willChange: "transform, opacity, filter",
      }}
      className="text-[clamp(3.5rem,10vw,8rem)] font-thin uppercase text-center"
    >
      The Shell
    </motion.h1>
  );
}

/* ─────────────────────────────────────────────
   MAIN COMPONENT
───────────────────────────────────────────── */
export default function TheShellLanding() {
  const mouse        = useRef({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const locationRef  = useRef(null);
  const servicesRef  = useRef(null);

  const { scrollY } = useScroll();

  // Location slide-in
  const locationX = useTransform(scrollY, [200, 500], [-80, 0]);
  const locationOpacity = useTransform(scrollY, [200, 450], [0, 1]);

  // Parallax for canvas
  const canvasY = useTransform(scrollY, [0, 600], [0, 80]);

  // Spring-smooth canvas parallax
  const canvasYSpring = useSpring(canvasY, { stiffness: 60, damping: 20 });

  // Mouse tracking
  const handleMouseMove = useCallback((e) => {
    const { innerWidth: w, innerHeight: h } = window;
    mouse.current = {
      x: (e.clientX / w - 0.5) * 2,
      y: (e.clientY / h - 0.5) * 2,
    };
  }, []);

  // GSAP scroll-triggered line reveals
  useEffect(() => {
    const lines = document.querySelectorAll(".gsap-reveal");
    lines.forEach((el) => {
      gsap.fromTo(
        el,
        { y: 30, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 1, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
        }
      );
    });

    // Horizontal marquee
    const marquee = document.querySelector(".marquee-track");
    if (marquee) {
      gsap.to(marquee, {
        x: "-50%",
        duration: 18,
        ease: "none",
        repeat: -1,
      });
    }

    return () => ScrollTrigger.getAll().forEach((t) => t.kill());
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen overflow-x-hidden"
      style={{ background: tokens.charcoal, fontFamily: "'DM Sans', sans-serif" }}
      onMouseMove={handleMouseMove}
    >
      {/* Google Fonts */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,200;0,300;0,400;1,200;1,300&family=DM+Sans:wght@300;400;500&display=swap');

        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }

        ::selection { background: rgba(201,168,76,0.35); color: #F5EFE0; }

        .marquee-track { display: flex; gap: 4rem; white-space: nowrap; }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.85rem 2.2rem;
          border-radius: 100px;
          font-size: 0.8rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-weight: 400;
          position: relative;
          overflow: hidden;
          transition: box-shadow 0.35s;
          background: linear-gradient(135deg, #C9A84C, #A07830);
          color: #1A1A18;
          font-family: 'DM Sans', sans-serif;
          text-decoration: none;
          cursor: pointer;
          border: none;
        }
        .btn-primary::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(255,255,255,0.12);
          opacity: 0;
          transition: opacity 0.3s;
        }
        .btn-primary:hover::after { opacity: 1; }
        .btn-primary:hover {
          box-shadow: 0 0 32px rgba(201,168,76,0.45), 0 0 8px rgba(201,168,76,0.2);
        }

        .btn-ghost {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.85rem 2.2rem;
          border-radius: 100px;
          font-size: 0.8rem;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-weight: 400;
          position: relative;
          overflow: hidden;
          background: transparent;
          color: #F5EFE0;
          border: 1px solid rgba(245,239,224,0.25);
          font-family: 'DM Sans', sans-serif;
          text-decoration: none;
          cursor: pointer;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        .btn-ghost:hover {
          border-color: rgba(91,168,160,0.7);
          box-shadow: 0 0 24px rgba(91,168,160,0.18);
        }

        /* Thin horizontal rule */
        .rule { height: 1px; background: linear-gradient(90deg, transparent, rgba(201,168,76,0.35), transparent); }

        /* Noise overlay for texture */
        .noise-overlay {
          position: fixed;
          inset: 0;
          pointer-events: none;
          z-index: 1;
          opacity: 0.025;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
          background-size: 180px;
        }
      `}</style>

      {/* Noise Overlay */}
      <div className="noise-overlay" />

      {/* Custom Cursor (desktop) */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      {/* ── NAV ─────────────────────────────────── */}
      <motion.nav
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-5"
        style={{
          background:     "rgba(26,26,24,0.55)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          borderBottom: "1px solid rgba(201,168,76,0.1)",
        }}
      >
        <div className="flex items-center gap-3">
          <span style={{ color: tokens.gold, fontSize: "1.3rem" }}>◎</span>
          <span
            style={{
              color: tokens.sand,
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "1.1rem",
              letterSpacing: "0.28em",
              fontWeight: 300,
            }}
          >
            THE SHELL
          </span>
        </div>

        <div className="hidden md:flex items-center gap-10">
          {["Services", "Experience", "Reviews", "Visit"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-xs tracking-widest uppercase transition-colors duration-300"
              style={{ color: "rgba(245,239,224,0.5)", fontFamily: "'DM Sans', sans-serif" }}
              onMouseEnter={(e) => (e.target.style.color = tokens.gold)}
              onMouseLeave={(e) => (e.target.style.color = "rgba(245,239,224,0.5)")}
            >
              {item}
            </a>
          ))}
        </div>

        <MagneticButton>
          <a href="tel:09718391582" className="btn-ghost" style={{ padding: "0.55rem 1.4rem", fontSize: "0.72rem" }}>
            Call Now
          </a>
        </MagneticButton>
      </motion.nav>

      {/* ── HERO ──────────────────────────────────── */}
      <section
        id="experience"
        className="relative h-screen flex flex-col items-center justify-center overflow-hidden"
      >
        {/* 3D Canvas — parallax on scroll */}
        <motion.div
          style={{ y: canvasYSpring }}
          className="absolute inset-0 z-0"
        >
          <Canvas
            camera={{ position: [0, 0, 5.5], fov: 45 }}
            dpr={[1, 1.8]}
            shadows
            style={{ background: "transparent" }}
          >
            <Scene mouse={mouse} />
          </Canvas>
        </motion.div>

        {/* Vignette */}
        <div
          className="absolute inset-0 z-[1] pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at center, transparent 30%, ${tokens.charcoal} 90%)`,
          }}
        />

        {/* Kinetic Title */}
        <div className="relative z-[2] flex flex-col items-center select-none px-4">
          <motion.p
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.3em" }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs uppercase mb-10"
            style={{ color: tokens.teal, fontFamily: "'DM Sans', sans-serif" }}
          >
            Luxury Salon · New Delhi
          </motion.p>

          <KineticTitle scrollY={scrollY} />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="mt-8 text-sm text-center max-w-xs leading-relaxed"
            style={{ color: "rgba(245,239,224,0.45)", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
          >
            Where artistry meets ritual, and every visit becomes a memory.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center gap-4 mt-12"
          >
            <MagneticButton>
              <button className="btn-primary">
                Experience Elegance ✦
              </button>
            </MagneticButton>
            <MagneticButton>
              <a href="tel:09718391582" className="btn-ghost">
                Instant Call →
              </a>
            </MagneticButton>
          </motion.div>
        </div>

        {/* ── GLASS CARDS (Floating HUD) ─── */}
        <div className="absolute bottom-10 left-4 md:left-10 z-10">
          <GlassCard delay={1.1} className="min-w-[170px]">
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: tokens.teal }}>Opening Hours</p>
            <p className="text-2xl font-light" style={{ color: tokens.sand, fontFamily: "'Cormorant Garamond', serif" }}>8:00 AM</p>
            <p className="text-xs mt-0.5" style={{ color: "rgba(245,239,224,0.4)" }}>— 9:00 PM Daily</p>
          </GlassCard>
        </div>

        <div className="absolute bottom-10 right-4 md:right-10 z-10">
          <GlassCard delay={1.2} className="min-w-[170px]">
            <p className="text-xs tracking-widest uppercase mb-1" style={{ color: tokens.teal }}>Google Reviews</p>
            <div className="flex items-baseline gap-2">
              <p className="text-2xl font-light" style={{ color: tokens.sand, fontFamily: "'Cormorant Garamond', serif" }}>4.9</p>
              <div className="flex gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <span key={i} style={{ color: tokens.gold, fontSize: "0.65rem" }}>★</span>
                ))}
              </div>
            </div>
            <p className="text-xs mt-0.5" style={{ color: "rgba(245,239,224,0.4)" }}>300+ verified reviews</p>
          </GlassCard>
        </div>

        {/* Scroll cue */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
        >
          <div className="w-px h-10" style={{ background: `linear-gradient(to bottom, ${tokens.gold}, transparent)` }} />
        </motion.div>
      </section>

      {/* ── SCROLLYTELLING LOCATION REVEAL ─── */}
      <section className="relative py-24 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between gap-10 overflow-hidden">
        <div className="rule w-full absolute top-0 left-0 right-0" />

        {/* Left: tagline */}
        <div className="flex-1 max-w-sm">
          <p className="gsap-reveal text-xs tracking-widest uppercase mb-4" style={{ color: tokens.teal }}>The Address</p>
          <h2
            className="gsap-reveal text-4xl md:text-5xl font-thin leading-tight"
            style={{ color: tokens.sand, fontFamily: "'Cormorant Garamond', serif" }}
          >
            Find us where<br /><em>luxury lives</em>
          </h2>
        </div>

        {/* Right: sliding location detail */}
        <motion.div
          ref={locationRef}
          style={{ x: locationX, opacity: locationOpacity }}
          className="flex-1 max-w-sm"
        >
          <div
            className="p-8 rounded-2xl"
            style={{
              background:     "rgba(91,168,160,0.06)",
              border:  "1px solid rgba(91,168,160,0.2)",
              backdropFilter: "blur(12px)",
            }}
          >
            <p className="text-xs tracking-widest uppercase mb-6" style={{ color: tokens.gold }}>S-11, Vijay Vihar</p>
            <p className="text-base font-light leading-loose" style={{ color: tokens.sand, fontFamily: "'Cormorant Garamond', serif", fontSize: "1.15rem" }}>
              Block A, Uttam Nagar East<br />New Delhi — 110059
            </p>
            <div className="rule my-6" />
            <div className="flex gap-4 flex-wrap">
              <MagneticButton>
                <a
                  href="https://maps.google.com/?q=S-11+Vijay+Vihar+Uttam+Nagar+East+New+Delhi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost"
                  style={{ padding: "0.6rem 1.4rem", fontSize: "0.72rem" }}
                >
                  Get Directions →
                </a>
              </MagneticButton>
              <MagneticButton>
                <a href="tel:09718391582" className="btn-primary" style={{ padding: "0.6rem 1.4rem", fontSize: "0.72rem" }}>
                  097183 91582
                </a>
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── MARQUEE ─────────────────────────────── */}
      <div
        className="overflow-hidden py-5 border-y"
        style={{ borderColor: "rgba(201,168,76,0.12)" }}
      >
        <div className="marquee-track">
          {[...Array(2)].map((_, i) => (
            <React.Fragment key={i}>
              {["Signature Cuts", "◎", "Pearl Treatments", "◎", "Colour Alchemy", "◎", "Bridal Atelier", "◎", "Nail Art", "◎", "Keratin Rituals", "◎"].map((t, j) => (
                <span
                  key={`${i}-${j}`}
                  style={{
                    color: j % 2 === 1 ? tokens.gold : "rgba(245,239,224,0.35)",
                    fontFamily: j % 2 === 1 ? undefined : "'Cormorant Garamond', serif",
                    fontSize:   j % 2 === 1 ? "0.8rem"  : "0.75rem",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                  }}
                >
                  {t}
                </span>
              ))}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* ── SERVICES ─────────────────────────── */}
      <section id="services" ref={servicesRef} className="py-24 px-6 md:px-16">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16 text-center">
            <p className="gsap-reveal text-xs tracking-widest uppercase mb-3" style={{ color: tokens.teal }}>Curated for You</p>
            <h2
              className="gsap-reveal text-4xl md:text-5xl font-thin"
              style={{ color: tokens.sand, fontFamily: "'Cormorant Garamond', serif" }}
            >
              Our Services
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {services.map((s, i) => (
              <ServiceCard key={s.title} service={s} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── REVIEWS ─────────────────────────── */}
      <section id="reviews" className="py-24 px-6 md:px-16" style={{ background: "rgba(91,168,160,0.03)" }}>
        <div className="rule mb-20" />
        <div className="max-w-5xl mx-auto">
          <div className="mb-14 flex items-end justify-between flex-wrap gap-6">
            <div>
              <p className="gsap-reveal text-xs tracking-widest uppercase mb-3" style={{ color: tokens.teal }}>Voices</p>
              <h2
                className="gsap-reveal text-4xl md:text-5xl font-thin"
                style={{ color: tokens.sand, fontFamily: "'Cormorant Garamond', serif" }}
              >
                What they say
              </h2>
            </div>
            <div className="text-right">
              <p className="text-5xl font-thin" style={{ color: tokens.gold, fontFamily: "'Cormorant Garamond', serif" }}>4.9</p>
              <div className="flex gap-1 justify-end">
                {[...Array(5)].map((_, i) => <span key={i} style={{ color: tokens.gold }}>★</span>)}
              </div>
              <p className="text-xs mt-1" style={{ color: "rgba(245,239,224,0.35)" }}>Google Reviews</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {reviews.map((r, i) => (
              <motion.div
                key={r.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="p-6 rounded-2xl"
                style={{
                  background:     "rgba(245,239,224,0.04)",
                  border:  "1px solid rgba(201,168,76,0.12)",
                }}
              >
                <div className="flex gap-0.5 mb-4">
                  {[...Array(r.stars)].map((_, j) => (
                    <span key={j} style={{ color: tokens.gold, fontSize: "0.75rem" }}>★</span>
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-5 italic" style={{ color: "rgba(245,239,224,0.65)", fontFamily: "'Cormorant Garamond', serif", fontSize: "1rem" }}>
                  "{r.text}"
                </p>
                <p className="text-xs tracking-widest uppercase" style={{ color: tokens.teal }}>— {r.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
        <div className="rule mt-20" />
      </section>

      {/* ── CTA SECTION ─────────────────────── */}
      <section className="relative py-32 px-6 flex flex-col items-center text-center overflow-hidden">
        {/* Ambient glow */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(ellipse 60% 50% at 50% 50%, rgba(91,168,160,0.07), transparent)`,
          }}
        />

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-xs tracking-widest uppercase mb-6"
          style={{ color: tokens.teal }}
        >
          Ready to Begin?
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl font-thin mb-6 max-w-2xl"
          style={{ color: tokens.sand, fontFamily: "'Cormorant Garamond', serif", lineHeight: 1.1 }}
        >
          Your next chapter<br /><em style={{ color: tokens.goldLight }}>starts here.</em>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-sm mb-12 max-w-xs leading-relaxed"
          style={{ color: "rgba(245,239,224,0.4)", fontFamily: "'Cormorant Garamond', serif", fontStyle: "italic" }}
        >
          Step into The Shell and let us craft an experience that is unmistakably yours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center gap-5"
        >
          <MagneticButton>
            <button className="btn-primary" style={{ padding: "1rem 2.8rem", fontSize: "0.85rem" }}>
              Experience Elegance ✦
            </button>
          </MagneticButton>
          <MagneticButton>
            <a href="tel:09718391582" className="btn-ghost" style={{ padding: "1rem 2.8rem", fontSize: "0.85rem" }}>
              097183 91582
            </a>
          </MagneticButton>
        </motion.div>
      </section>

      {/* ── FOOTER ────────────────────────────── */}
      <footer
        id="visit"
        className="px-6 md:px-16 py-12"
        style={{ borderTop: "1px solid rgba(201,168,76,0.12)" }}
      >
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start justify-between gap-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span style={{ color: tokens.gold }}>◎</span>
              <span
                style={{
                  color: tokens.sand,
                  fontFamily: "'Cormorant Garamond', serif",
                  letterSpacing: "0.25em",
                  fontWeight: 300,
                  fontSize: "0.95rem",
                }}
              >
                THE SHELL
              </span>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: "rgba(245,239,224,0.35)", maxWidth: 220 }}>
              S-11, Vijay Vihar, Block A<br />Uttam Nagar East<br />New Delhi — 110059
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-16 gap-y-3">
            {[
              ["Hours", "8:00 AM — 9:00 PM"],
              ["Phone", "097183 91582"],
              ["Rating", "4.9 ★ Google"],
              ["Days", "Open Daily"],
            ].map(([label, val]) => (
              <div key={label}>
                <p className="text-xs tracking-widest uppercase mb-0.5" style={{ color: tokens.teal }}>{label}</p>
                <p className="text-sm font-light" style={{ color: "rgba(245,239,224,0.6)", fontFamily: "'Cormorant Garamond', serif" }}>{val}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rule mt-10 mb-6" />
        <p className="text-center text-xs" style={{ color: "rgba(245,239,224,0.2)", letterSpacing: "0.1em" }}>
          © 2026 The Shell. All rights reserved. Crafted with intention.
        </p>
      </footer>
    </div>
  );
}
