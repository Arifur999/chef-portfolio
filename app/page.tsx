"use client";
import { useEffect, useRef } from "react";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);
const LuxuryCanvas = dynamic(() => import("./_components/luxury-canvas"), {
  ssr: false,
});

export default function Home() {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    // Smooth Scroll (Lenis)
    const lenis = new Lenis();
    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    // GSAP Animations
    const ctx = gsap.context(() => {
      // Hero Text Reveal
      gsap.from(".hero-title", {
        y: 100,
        opacity: 0,
        duration: 1.5,
        ease: "power4.out",
        stagger: 0.2,
      });

      // Section Reveal on Scroll
      gsap.utils.toArray(".reveal").forEach((section: any) => {
        gsap.from(section, {
          y: 50,
          opacity: 0,
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
          },
        });
      });
    }, containerRef);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      ctx.revert();
    };
  }, []);

  return (
    <main ref={containerRef} className="relative">
      {/* NAVBAR */}
      <nav className="fixed top-0 w-full z-50 flex justify-between items-center px-10 py-8 mix-blend-difference text-white">
        <h1 className="font-playfair text-2xl font-bold tracking-widest">CHEF ARMAN</h1>
        <div className="hidden md:flex gap-10 text-xs uppercase tracking-[0.2em]">
          <a href="#about" className="hover:text-luxury-gold transition-colors">About</a>
          <a href="#dishes" className="hover:text-luxury-gold transition-colors">Signature</a>
          <a href="#contact" className="hover:text-luxury-gold transition-colors">Contact</a>
        </div>
        <button className="border border-luxury-gold px-6 py-2 text-xs uppercase tracking-widest hover:bg-luxury-gold hover:text-white transition-all">
          Book Table
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="h-screen flex flex-col md:flex-row items-center px-[10%] relative overflow-hidden">
        <div className="flex-1 z-10">
          <h1 className="hero-title font-playfair text-6xl md:text-8xl leading-tight">
            Crafted with <br /> <span className="italic text-luxury-gold">Passion.</span>
          </h1>
          <p className="hero-title mt-6 text-lg text-gray-600 max-w-md">
            Award-winning chef bringing Michelin-star dining experiences to your private table.
          </p>
        </div>
        
        <div className="flex-1 h-full w-full absolute top-0 right-0 md:relative md:h-[80vh]">
          <LuxuryCanvas />
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="reveal py-32 px-[10%] grid md:grid-cols-2 gap-20 items-center">
        <div className="relative h-[600px] rounded-2xl overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&q=80" 
            alt="Chef Portrait" 
            className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
          />
        </div>
        <div>
          <h2 className="font-playfair text-5xl mb-8">The Story Behind the Plate</h2>
          <p className="text-gray-600 text-lg leading-relaxed mb-10">
            With 15 years in the world's most prestigious kitchens of Paris and New York, 
            Chef Arman believes that true cooking is an art form that engages all senses.
          </p>
          <div className="grid grid-cols-3 gap-10">
            <div>
              <span className="text-luxury-gold text-3xl font-playfair block">3</span>
              <span className="text-xs uppercase tracking-widest text-gray-400">Michelin Stars</span>
            </div>
            <div>
              <span className="text-luxury-gold text-3xl font-playfair block">15+</span>
              <span className="text-xs uppercase tracking-widest text-gray-400">Years Exp</span>
            </div>
            <div>
              <span className="text-luxury-gold text-3xl font-playfair block">200+</span>
              <span className="text-xs uppercase tracking-widest text-gray-400">Dishes</span>
            </div>
          </div>
        </div>
      </section>

      {/* DISHES GRID */}
      <section id="dishes" className="reveal py-32 bg-white">
        <div className="text-center mb-20">
          <h2 className="font-playfair text-5xl mb-4">Signature Creations</h2>
          <div className="w-20 h-[1px] bg-luxury-gold mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-gray-100">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="group relative bg-luxury-bg overflow-hidden aspect-square cursor-pointer">
              <img 
                src={`https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=800&sig=${i}`} 
                alt="Dish" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-center items-center text-white p-10">
                <span className="text-xs uppercase tracking-[0.3em] mb-4 text-luxury-gold">Entrée</span>
                <h3 className="font-playfair text-2xl text-center">Truffle Infused Wagyu</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="reveal py-32 px-[10%]">
        <div className="max-w-4xl mx-auto border border-luxury-gold/20 p-16 rounded-3xl">
          <h2 className="font-playfair text-5xl text-center mb-16">Inquire for Private Events</h2>
          <form className="grid gap-10">
            <input 
              type="text" 
              placeholder="YOUR NAME" 
              className="bg-transparent border-b border-gray-300 py-4 focus:border-luxury-gold outline-none transition-colors uppercase text-xs tracking-widest"
            />
            <input 
              type="email" 
              placeholder="EMAIL ADDRESS" 
              className="bg-transparent border-b border-gray-300 py-4 focus:border-luxury-gold outline-none transition-colors uppercase text-xs tracking-widest"
            />
            <textarea 
              placeholder="YOUR MESSAGE" 
              rows={4}
              className="bg-transparent border-b border-gray-300 py-4 focus:border-luxury-gold outline-none transition-colors uppercase text-xs tracking-widest"
            />
            <button className="bg-luxury-gold text-white py-5 text-xs uppercase tracking-[0.3em] hover:bg-black transition-colors">
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 border-t border-gray-200 text-center">
        <h2 className="font-playfair text-3xl mb-8">Chef Arman</h2>
        <div className="flex justify-center gap-6 mb-10 text-xs uppercase tracking-widest">
          <a href="#" className="hover:text-luxury-gold transition-colors">Instagram</a>
          <a href="#" className="hover:text-luxury-gold transition-colors">Facebook</a>
        </div>
        <p className="text-[10px] uppercase tracking-widest text-gray-400">
          &copy; 2025 Chef Arman. All rights reserved.
        </p>
      </footer>
    </main>
  );
}
