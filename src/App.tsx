import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Camera, 
  Pizza, 
  Trophy, 
  Theater, 
  Users, 
  Code,
  Heart
} from 'lucide-react';

// --- Types ---
interface Stat {
  num: number | string;
  label: string;
  symbol?: string;
}


interface TimelineItem {
  year: string;
  title: string;
  desc: string;
}

interface GalleryItem {
  emoji: string;
  label: string;
  image: string;
}

const STATS: Stat[] = [
  { num: 1095, label: "Days Together" },
  { num: 45, label: "Subjects Survived" },
  { num: "312+", label: "Lectures Attended" },
  { num: "∞", label: "Memories Made", symbol: "∞" }
];


const GALLERY_ITEMS: GalleryItem[] = [
  { emoji: "🎓", label: "Graduation Day", image: "https://picsum.photos/seed/grad-day/400/300" },
  { emoji: "💻", label: "Coding Lab", image: "https://picsum.photos/seed/coding-lab/400/300" },
  { emoji: "📚", label: "Library Hours", image: "https://picsum.photos/seed/library-night/400/300" },
  { emoji: "🎭", label: "Cultural Fest", image: "https://picsum.photos/seed/cult-fest/400/300" },
  { emoji: "💻", label: "Last-Minute Projects", image: "https://picsum.photos/seed/coding-stress/400/300" },
  { emoji: "🍕", label: "Canteen Life", image: "https://picsum.photos/seed/canteen-life/400/300" },
  { emoji: "📸", label: "Batch Photos", image: "https://picsum.photos/seed/batch-photo/400/300" },
  { emoji: "🏢", label: "Backbench Chaos", image: "https://picsum.photos/seed/classroom-fun/400/300" },
  { emoji: "⚽", label: "Sports Day", image: "https://picsum.photos/seed/sports-day/400/300" },
  { emoji: "📝", label: "Exam Hall Vibes", image: "https://picsum.photos/seed/exam-hall/400/300" },
  { emoji: "🎤", label: "Farewell Celebration", image: "https://picsum.photos/seed/farewell-night/400/300" },
  { emoji: "🚀", label: "The Mass Bunks", image: "https://picsum.photos/seed/mass-bunk/400/300" },
];

const TIMELINE: TimelineItem[] = [
  { year: "October 2023", title: "The First Day 🌱", desc: "Nervous faces, new ID cards, and the first Hello World program. We had no idea what lay ahead." },
  { year: "February 2024", title: "First Semester Exams 😰", desc: "All-nighters, shared notes at midnight, and the relieved texts after it was over." },
  { year: "March 2024", title: "The Mass Bunks 🚀", desc: "The day the entire batch decided to skip lecture for a movie. A moment of pure, unified rebellion." },
  { year: "November 2024", title: "Fests 🎉", desc: "Code-athons, gaming tournaments, and the chaotic energy of winning our first team challenge." },
  { year: "September 2025", title: "Final Year Begins 🎓", desc: "The real world started knocking. We answered together, stronger and more chaotic than ever." },
  { year: "June 2025", title: "The Internship Hustle 💼", desc: "Our first taste of the corporate world. Many bugs were found, and many coffees were drank." },
  { year: "April 2026", title: "Project Submission Week 📝", desc: "The week we learned more about coding than we did in the entire semester. Coffee was our only fuel." },
  { year: "May 2026", title: "Farewell Celebration ✨", desc: "The last chapter. Not an ending — a launch. The world better be ready for BCA 2026." }
];

const QUOTES = [
  { q: "Don't cry because it's over. Smile because it happened — and because you survived three years of Data Structures.", a: "BCA Batch Wisdom" },
  { q: "Not all classrooms have four walls. Some are canteens, labs, and corridors at midnight.", a: "Anonymous, probably a BCA student" },
  { q: "The best programs we wrote weren't in C or Java. They were the friendships we compiled together.", a: "Professor Nostalgia" },
  { q: "Wherever you go, go with all your heart — and a GitHub profile.", a: "Confucius, reimagined" },
];

// --- Components ---

const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let W = window.innerWidth;
    let H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;

    const particles: { x: number; y: number; r: number; vx: number; vy: number; phase: number; speed: number }[] = [];
    const count = 120;

    for (let i = 0; i < count; i++) {
       particles.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.5 + 0.3,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 0.006 + 0.003
      });
    }

    let animationId: number;
    let tick = 0;

    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      tick += 0.01;
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = W;
        if (p.x > W) p.x = 0;
        if (p.y < 0) p.y = H;
        if (p.y > H) p.y = 0;

        const alpha = 0.2 + 0.6 * Math.abs(Math.sin(tick * p.speed + p.phase));
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 201, 110, ${alpha})`;
        ctx.fill();
      });
      animationId = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    draw();

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
};

const Countdown = () => {
  const target = new Date('2026-05-11T10:00:00').getTime();
  const [timeLeft, setTimeLeft] = useState({ d: 0, h: 0, m: 0, s: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      const now = Date.now();
      const diff = target - now;
      if (diff <= 0) {
        clearInterval(interval);
        return;
      }
      setTimeLeft({
        d: Math.floor(diff / (1000 * 60 * 60 * 24)),
        h: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        m: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        s: Math.floor((diff % (1000 * 60)) / 1000)
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [target]);

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className="flex justify-center gap-1.5 sm:gap-4 md:gap-6 items-center">
      {[
        { val: timeLeft.d, label: 'Days' },
        { val: timeLeft.h, label: 'Hours' },
        { val: timeLeft.m, label: 'Min' },
        { val: timeLeft.s, label: 'Sec' }
      ].map((item, idx, arr) => (
        <React.Fragment key={item.label}>
          <motion.div 
            whileHover={{ y: -8 }}
            className="relative bg-gold/5 border border-gold/20 rounded-xl sm:rounded-2xl p-2 sm:p-5 md:p-6 flex-1 min-w-[65px] max-w-[120px] text-center overflow-hidden interactive-card"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-gold/10 to-transparent pointer-events-none" />
            <span className="font-serif text-2xl sm:text-4xl md:text-5xl text-gold relative block leading-none">
              {pad(item.val)}
            </span>
            <span className="text-[7px] sm:text-[10px] tracking-[1px] sm:tracking-[3px] uppercase text-white/40 mt-1 sm:mt-2 block">
              {item.label}
            </span>
          </motion.div>
          {idx < arr.length - 1 && (
            <div className="hidden xs:flex font-serif text-xl sm:text-4xl text-gold/30 items-center">:</div>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default function App() {
  const [activeQuote, setActiveQuote] = useState(0);
  const { scrollYProgress } = useScroll();
  const heroYearOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroYearScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.2]);

  const [confetti, setConfetti] = useState<{ id: number; color: string; left: number; size: number; shape: string; duration: number; delay: number }[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveQuote((prev) => (prev + 1) % QUOTES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const launchConfetti = () => {
    const colors = ['#e8c96e', '#e8527a', '#9d79f5', '#34d399', '#60a5fa', '#fb923c', '#f9fafb'];
    const newConfetti = Array.from({ length: 50 }).map((_, i) => ({
      id: Date.now() + i,
      color: colors[Math.floor(Math.random() * colors.length)],
      left: Math.random() * 100,
      size: 7 + Math.random() * 9,
      shape: Math.random() > 0.5 ? '50%' : '3px',
      duration: 2.2 + Math.random() * 2,
      delay: Math.random() * 0.6
    }));
    setConfetti(prev => [...prev, ...newConfetti]);
    setTimeout(() => {
      setConfetti(prev => prev.filter(c => !newConfetti.find(nc => nc.id === c.id)));
    }, 5000);
  };

  return (
    <div className="relative min-h-screen">
      <ParticleBackground />

      <AnimatePresence>
        {confetti.map(c => (
          <motion.div
            key={c.id}
            initial={{ y: -20, opacity: 1, rotate: 0 }}
            animate={{ 
              y: '110vh', 
              opacity: 0, 
              rotate: 900,
              scale: 0.5
            }}
            transition={{ duration: c.duration, delay: c.delay, ease: "linear" }}
            className="fixed top-[-20px] pointer-events-none z-[9999]"
            style={{
              left: `${c.left}vw`,
              backgroundColor: c.color,
              width: `${c.size}px`,
              height: `${c.size}px`,
              borderRadius: c.shape
            }}
          />
        ))}
      </AnimatePresence>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-100 flex justify-between items-center px-6 md:px-12 py-4 bg-dark/65 backdrop-blur-xl border-b border-gold/10 transition-all duration-400">
        <div className="font-serif text-sm md:text-base text-gold tracking-[3px] uppercase">✦ Last login 2026</div>

      </nav>

      {/* Hero Section */}
      <section id="hero" className="relative z-[2] min-h-screen flex flex-col items-center justify-center text-center p-6 overflow-hidden">
        {/* Floating Orbs */}
        <div className="absolute top-[-10%] left-[-10%] w-[400px] h-[400px] bg-purple/10 blur-[80px] rounded-full animate-pulse pointer-events-none" />
        <div className="absolute bottom-[-5%] right-[-8%] w-[350px] h-[350px] bg-rose/10 blur-[80px] rounded-full animate-pulse delay-1000 pointer-events-none" />
        <div className="absolute top-[40%] right-[15%] w-[280px] h-[280px] bg-gold/5 blur-[80px] rounded-full animate-pulse delay-2000 pointer-events-none" />

        <motion.div 
          style={{ opacity: heroYearOpacity, scale: heroYearScale }}
          className="font-cormorant text-[clamp(5rem,18vw,13rem)] font-light leading-none text-transparent text-stroke absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none tracking-[-4px] select-none"
        >
          2026
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-[10px] tracking-[5px] uppercase text-rose mb-4"
        >
          BCA · Class of 2026
        </motion.p>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="font-serif text-[clamp(2.4rem,6vw,5rem)] font-black leading-[1.08] relative mb-6"
        >
          BCA 2023-2026<br /><em className="not-italic text-gold italic">Golden Batch</em>
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="flex items-center gap-4 justify-center my-6 w-full max-w-xs"
        >
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-gold" />
          <span className="text-[10px] tracking-[4px] uppercase text-gold">farewell</span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-gold to-transparent" />
        </motion.div>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-cormorant text-[clamp(1.1rem,2vw,1.4rem)] font-light text-white/50 tracking-wide max-w-2xl mb-8 leading-relaxed"
        >
          Our journey as a batch has been nothing short of extraordinary. We cordially invite you to join us as we celebrate the stories, the struggles, and the success of the BCA Batch of 2026. From 'Hello World' to our final logout together.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="flex flex-wrap justify-center gap-4 mb-10"
        >
          <div className="bg-gold/7 border border-gold/20 rounded-full px-5 py-2 text-[12px] text-white/70 flex items-center gap-2 backdrop-blur-md">
            <Calendar className="w-4 h-4 text-gold" /> 11 May 2026
          </div>
          <div className="bg-gold/7 border border-gold/20 rounded-full px-5 py-2 text-[12px] text-white/70 flex items-center gap-2 backdrop-blur-md">
            <Clock className="w-4 h-4 text-gold" /> 10:00 AM Onwards
          </div>
          <div className="bg-gold/7 border border-gold/20 rounded-full px-5 py-2 text-[12px] text-white/70 flex items-center gap-2 backdrop-blur-md">
            <MapPin className="w-4 h-4 text-gold" /> College Auditorium
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.85 }}
        >
          <button 
            onClick={launchConfetti}
            className="bg-gradient-to-br from-[#e8c96e] to-[#c89b30] text-dark font-bold text-[13px] tracking-[2px] uppercase px-10 py-3.5 rounded-full shadow-[0_0_30px_rgba(232,201,110,0.2)] hover:scale-105 transition-transform cursor-pointer"
          >
            You're Invited ✨
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.4 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] tracking-[3px] uppercase">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent origin-top animate-bounce" />
        </motion.div>
      </section>

      {/* Countdown Section */}
      <section id="countdown" className="relative z-[2] py-16 md:py-28 px-6 bg-white/[0.015] border-y border-gold/15">
        <Countdown />
      </section>

      {/* Quote Section */}
      <section className="relative z-[2] py-20 px-6 text-center overflow-hidden">
        <motion.div 
          key={activeQuote}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-3xl mx-auto"
        >
          <div className="relative font-serif text-xl md:text-3xl italic text-white/75 leading-relaxed">
            <span className="absolute -top-6 -left-4 text-7xl text-gold/10 font-serif leading-none">“</span>
            {QUOTES[activeQuote].q}
          </div>
        </motion.div>
      </section>

      {/* Gallery Carousel */}
      <section id="gallery" className="relative z-[2] py-16 md:py-24 bg-white/[0.015] border-y border-gold/15 overflow-hidden">
        <div className="relative group overflow-hidden">
          <div className="absolute left-0 top-0 w-20 h-full bg-gradient-to-r from-dark to-transparent z-[3] pointer-events-none" />
          <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-dark to-transparent z-[3] pointer-events-none" />
          
          <div className="flex gap-4 animate-slide-carousel w-max py-4">
            {[...GALLERY_ITEMS, ...GALLERY_ITEMS].map((item, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ 
                  y: -8,
                  scale: 1.02,
                  borderColor: "rgba(232, 201, 110, 0.4)",
                  boxShadow: "0 10px 30px -10px rgba(0,0,0,0.5)"
                }}
                transition={{ duration: 0.5, delay: (idx % GALLERY_ITEMS.length) * 0.05 }}
                className="w-60 h-40 rounded-2xl border border-white/10 relative overflow-hidden flex flex-col items-center justify-center gap-3 interactive-card group/item cursor-pointer"
              >
                <img 
                  src={item.image} 
                  alt={item.label}
                  className="absolute inset-0 w-full h-full object-cover opacity-30 group-hover/item:opacity-50 transition-opacity duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/40 to-transparent" />
                <motion.div 
                  whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
                  transition={{ duration: 0.4 }}
                  className="text-5xl filter drop-shadow-lg relative z-[1]"
                >
                  {item.emoji}
                </motion.div>
                <div className="text-[11px] tracking-wider text-white/55 relative z-[1] group-hover/item:text-gold transition-colors">
                  {item.label}
                </div>
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section id="stats" className="relative z-[2] py-16 md:py-24 px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {STATS.map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="bg-white/5 border border-gold/20 rounded-3xl p-8 text-center relative overflow-hidden interactive-card"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/5 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent" />
              <span className="font-serif text-5xl text-gold block leading-none mb-3">
                {stat.num}
              </span>
              <span className="text-[10px] tracking-[2px] uppercase text-white/40">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Timeline Section */}
      <section id="journey" className="relative z-[2] py-16 md:py-28 px-6 bg-white/[0.015] border-t border-gold/15">
        <div className="relative max-w-3xl mx-auto pl-8">
          <div className="absolute left-0 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-gold to-transparent" />
          
          <div className="space-y-16">
            {TIMELINE.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="relative pl-10"
              >
                <div className="absolute left-[-36px] top-1.5 w-4 h-4 rounded-full bg-gold shadow-[0_0_0_4px_rgba(232,201,110,0.15),0_0_20px_rgba(232,201,110,0.3)]" />
                <div className="text-[11px] tracking-[3px] text-gold uppercase mb-1">{item.year}</div>
                <h3 className="font-serif text-xl mb-2">{item.title}</h3>
                <p className="text-[14px] text-white/50 leading-relaxed max-w-xl">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-[2] py-20 px-6 text-center border-t border-gold/15">
        <div className="font-serif text-3xl text-gold tracking-widest mb-4">✦ Last login 2026 ✦</div>
        <div className="font-cormorant text-xl text-white/40 italic mb-8">"The future is our canvas, but these three years will always be our golden background."</div>
        <div className="w-24 h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8" />
        <div className="text-[11px] tracking-[2px] text-white/20 uppercase">
          Made with <Heart className="inline w-3 h-3 text-rose align-middle" /> by the BCA Batch of 2026 · Always in our hearts
        </div>
      </footer>
    </div>
  );
}
