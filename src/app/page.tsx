"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef, useState, FormEvent } from "react";

/* ─── Image Data (all verified 200) ─── */
const IMAGES = {
  hero: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80",
  portfolio: [
    { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80", title: "Palm Jumeirah Villa", category: "Villa" },
    { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80", title: "Downtown Penthouse", category: "Penthouse" },
    { src: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80", title: "Business Bay Apartment", category: "Apartment" },
    { src: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&q=80", title: "Emirates Hills Estate", category: "Villa" },
    { src: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&q=80", title: "Dubai Marina Residence", category: "Apartment" },
    { src: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=800&q=80", title: "Jumeirah Bay Mansion", category: "Villa" },
  ],
  about: "https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=1200&q=80",
};

const SERVICES = [
  { title: "Residential Design", desc: "Bespoke interiors for villas, penthouses, and luxury apartments across Dubai." },
  { title: "Space Planning", desc: "Maximizing every square foot with intelligent, elegant layouts." },
  { title: "Fit-Out & Execution", desc: "Full turnkey delivery from concept to final handover." },
  { title: "Furniture Curation", desc: "Sourcing exclusive pieces from European and artisan collections." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.15 } },
};

/* ─── Navigation ─── */
function Navbar() {
  const [open, setOpen] = useState(false);
  const links = ["Portfolio", "Services", "About", "Contact"];
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1A1A1A]/90 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-white font-serif text-2xl tracking-wider">
          Studio <span className="text-[#C9A96E]">Noor</span>
        </a>
        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-white/70 hover:text-[#C9A96E] transition-colors text-sm tracking-widest uppercase">
              {l}
            </a>
          ))}
          <a href="#contact" className="ml-4 px-6 py-2 border border-[#C9A96E] text-[#C9A96E] text-sm tracking-widest uppercase hover:bg-[#C9A96E] hover:text-white transition-all">
            Get in Touch
          </a>
        </div>
        {/* Mobile toggle */}
        <button onClick={() => setOpen(!open)} className="md:hidden text-white" aria-label="Menu">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M18 6L6 18M6 6l12 12" /> : <><path d="M4 6h16" /><path d="M4 12h16" /><path d="M4 18h16" /></>}
          </svg>
        </button>
      </div>
      {/* Mobile menu */}
      {open && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="md:hidden bg-[#1A1A1A] px-6 pb-6">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="block py-3 text-white/70 hover:text-[#C9A96E] text-sm tracking-widest uppercase border-b border-white/5">
              {l}
            </a>
          ))}
        </motion.div>
      )}
    </nav>
  );
}

/* ─── Hero ─── */
function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      <motion.div style={{ y }} className="absolute inset-0">
        <Image src={IMAGES.hero} alt="Luxury interior by Studio Noor" fill className="object-cover" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/70" />
      </motion.div>
      <motion.div style={{ opacity }} className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6">
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm mb-4">
          Luxury Interior Design
        </motion.p>
        <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 1 }} className="text-white text-5xl md:text-7xl lg:text-8xl font-serif font-light leading-tight max-w-4xl">
          Where Light Meets <span className="italic text-[#C9A96E]">Design</span>
        </motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9, duration: 0.8 }} className="text-white/60 mt-6 max-w-lg text-lg font-light">
          Crafting timeless spaces for Dubai&apos;s most discerning residents since 2008.
        </motion.p>
        <motion.a href="#portfolio" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2 }} className="mt-10 px-8 py-3 border border-[#C9A96E] text-[#C9A96E] tracking-widest uppercase text-sm hover:bg-[#C9A96E] hover:text-white transition-all">
          View Our Work
        </motion.a>
      </motion.div>
      {/* Scroll indicator */}
      <motion.div animate={{ y: [0, 12, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10">
        <div className="w-[1px] h-16 bg-gradient-to-b from-transparent to-[#C9A96E]" />
      </motion.div>
    </section>
  );
}

/* ─── Portfolio ─── */
function Portfolio() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Villa", "Penthouse", "Apartment"];
  const filtered = filter === "All" ? IMAGES.portfolio : IMAGES.portfolio.filter((p) => p.category === filter);

  return (
    <section id="portfolio" className="py-24 px-6 bg-[#F5F0EB]">
      <div className="max-w-7xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <p className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm mb-3">Selected Work</p>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-[#1A1A1A]">Our Portfolio</h2>
        </motion.div>
        {/* Filters */}
        <div className="flex justify-center gap-6 mb-12 flex-wrap">
          {categories.map((c) => (
            <button key={c} onClick={() => setFilter(c)} className={`text-sm tracking-widest uppercase transition-all pb-1 border-b-2 ${filter === c ? "text-[#C9A96E] border-[#C9A96E]" : "text-[#9A9590] border-transparent hover:text-[#1A1A1A]"}`}>
              {c}
            </button>
          ))}
        </div>
        {/* Grid */}
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((p, i) => (
            <motion.div key={p.src + i} variants={fadeUp} className="group relative aspect-[4/3] overflow-hidden cursor-pointer">
              <Image src={p.src} alt={p.title} fill className="object-cover transition-transform duration-700 group-hover:scale-110" sizes="(max-width:768px) 100vw, (max-width:1024px) 50vw, 33vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                <div>
                  <p className="text-[#C9A96E] text-xs tracking-widest uppercase">{p.category}</p>
                  <p className="text-white text-xl font-serif mt-1">{p.title}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Services ─── */
function Services() {
  return (
    <section id="services" className="py-24 px-6 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-16">
          <p className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm mb-3">What We Do</p>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-white">Our Services</h2>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }} className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SERVICES.map((s, i) => (
            <motion.div key={i} variants={fadeUp} className="border border-white/10 p-8 md:p-10 group hover:border-[#C9A96E]/50 transition-colors duration-500">
              <span className="text-[#C9A96E] text-sm tracking-widest">0{i + 1}</span>
              <h3 className="text-white text-2xl md:text-3xl font-serif mt-4 mb-4">{s.title}</h3>
              <p className="text-white/50 font-light leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Stats ─── */
function Stats() {
  const stats = [
    { num: "3,000+", label: "Projects Completed" },
    { num: "15+", label: "Years of Excellence" },
    { num: "200+", label: "Luxury Villas" },
    { num: "98%", label: "Client Satisfaction" },
  ];
  return (
    <section className="py-20 px-6 bg-[#C9A96E]">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div key={i} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center">
            <p className="text-white text-4xl md:text-5xl font-serif">{s.num}</p>
            <p className="text-white/70 text-sm tracking-widest uppercase mt-2">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

/* ─── About ─── */
function About() {
  return (
    <section id="about" className="py-24 px-6 bg-[#F5F0EB]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="relative aspect-[3/4] overflow-hidden">
          <Image src={IMAGES.about} alt="Studio Noor workspace" fill className="object-cover" sizes="(max-width:1024px) 100vw, 50vw" />
          <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/60 to-transparent">
            <p className="text-[#C9A96E] font-serif text-3xl italic">&ldquo;Light transforms everything.&rdquo;</p>
          </div>
        </motion.div>
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.p variants={fadeUp} className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm mb-3">Our Story</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-light text-[#1A1A1A] mb-6">About Studio Noor</motion.h2>
          <motion.p variants={fadeUp} className="text-[#9A9590] font-light leading-relaxed mb-6">
            Founded in 2008, Studio Noor has become one of Dubai&apos;s most sought-after interior design studios. &ldquo;Noor&rdquo; — meaning light in Arabic — captures our philosophy: every space deserves to be illuminated by thoughtful, intentional design.
          </motion.p>
          <motion.p variants={fadeUp} className="text-[#9A9590] font-light leading-relaxed mb-8">
            With over 3,000 projects delivered across the UAE, our team of 25+ designers brings a refined blend of contemporary luxury and cultural sensitivity to every project — from intimate apartments in Downtown Dubai to sprawling estates on Palm Jumeirah.
          </motion.p>
          <motion.div variants={fadeUp} className="flex gap-12">
            <div>
              <p className="text-[#1A1A1A] text-3xl font-serif">25+</p>
              <p className="text-[#9A9590] text-sm tracking-widest uppercase mt-1">Designers</p>
            </div>
            <div>
              <p className="text-[#1A1A1A] text-3xl font-serif">15+</p>
              <p className="text-[#9A9590] text-sm tracking-widest uppercase mt-1">Years</p>
            </div>
            <div>
              <p className="text-[#1A1A1A] text-3xl font-serif">5</p>
              <p className="text-[#9A9590] text-sm tracking-widest uppercase mt-1">Awards</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Contact ─── */
function Contact() {
  const [submitted, setSubmitted] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    await fetch("https://formspree.io/f/xpwzgkqb", {
      method: "POST",
      body: data,
      headers: { Accept: "application/json" },
    });
    setSubmitted(true);
    form.reset();
  }

  return (
    <section id="contact" className="py-24 px-6 bg-[#1A1A1A]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        <motion.div variants={stagger} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          <motion.p variants={fadeUp} className="text-[#C9A96E] tracking-[0.3em] uppercase text-sm mb-3">Get in Touch</motion.p>
          <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-serif font-light text-white mb-6">Let&apos;s Create Something Beautiful</motion.h2>
          <motion.p variants={fadeUp} className="text-white/50 font-light leading-relaxed mb-10">
            Ready to transform your space? Contact us for a complimentary consultation. We&apos;d love to hear about your vision.
          </motion.p>
          <motion.div variants={fadeUp} className="space-y-4 text-white/50 text-sm">
            <p>📍 Business Bay, Dubai, UAE</p>
            <p>📞 +971 58 532 4519</p>
            <p>✉️ hello@studionoor.ae</p>
          </motion.div>
          {/* Google Maps */}
          <motion.div variants={fadeUp} className="mt-8 aspect-video w-full">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.178!2d55.26!3d25.1865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f682829c85c07%3A0xa5eda64d7acce700!2sBusiness%20Bay%20-%20Dubai!5e0!3m2!1sen!2sae!4v1700000000000!5m2!1sen!2sae"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Studio Noor Location - Business Bay, Dubai"
            />
          </motion.div>
        </motion.div>
        {/* Form */}
        <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {submitted ? (
            <div className="h-full flex items-center justify-center">
              <div className="text-center">
                <p className="text-[#C9A96E] text-5xl font-serif mb-4">Thank You</p>
                <p className="text-white/50">We&apos;ll be in touch within 24 hours.</p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-white/50 text-sm tracking-widest uppercase block mb-2">Name</label>
                <input name="name" required className="w-full bg-transparent border-b border-white/20 text-white py-3 focus:border-[#C9A96E] outline-none transition-colors" />
              </div>
              <div>
                <label className="text-white/50 text-sm tracking-widest uppercase block mb-2">Email</label>
                <input name="email" type="email" required className="w-full bg-transparent border-b border-white/20 text-white py-3 focus:border-[#C9A96E] outline-none transition-colors" />
              </div>
              <div>
                <label className="text-white/50 text-sm tracking-widest uppercase block mb-2">Phone</label>
                <input name="phone" type="tel" className="w-full bg-transparent border-b border-white/20 text-white py-3 focus:border-[#C9A96E] outline-none transition-colors" />
              </div>
              <div>
                <label className="text-white/50 text-sm tracking-widest uppercase block mb-2">Project Type</label>
                <select name="project_type" className="w-full bg-transparent border-b border-white/20 text-white py-3 focus:border-[#C9A96E] outline-none transition-colors">
                  <option value="" className="bg-[#1A1A1A]">Select...</option>
                  <option value="villa" className="bg-[#1A1A1A]">Villa</option>
                  <option value="penthouse" className="bg-[#1A1A1A]">Penthouse</option>
                  <option value="apartment" className="bg-[#1A1A1A]">Apartment</option>
                  <option value="commercial" className="bg-[#1A1A1A]">Commercial</option>
                </select>
              </div>
              <div>
                <label className="text-white/50 text-sm tracking-widest uppercase block mb-2">Tell Us About Your Project</label>
                <textarea name="message" rows={4} required className="w-full bg-transparent border-b border-white/20 text-white py-3 focus:border-[#C9A96E] outline-none transition-colors resize-none" />
              </div>
              <button type="submit" className="w-full py-4 bg-[#C9A96E] text-white tracking-widest uppercase text-sm hover:bg-[#E0C992] transition-colors mt-4">
                Send Message
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Footer ─── */
function Footer() {
  return (
    <footer className="py-12 px-6 bg-[#111]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/30 text-sm">© 2024 Studio Noor. All rights reserved.</p>
        <div className="flex gap-6">
          {["Instagram", "Pinterest", "LinkedIn"].map((s) => (
            <a key={s} href="#" className="text-white/30 hover:text-[#C9A96E] text-sm transition-colors">{s}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

/* ─── WhatsApp Button ─── */
function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/971585324519"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-[#25D366] rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform"
    >
      <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Portfolio />
      <Stats />
      <Services />
      <About />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
