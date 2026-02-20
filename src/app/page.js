'use client';
import DemoInsight from "@/components/DemoInsight";
import Features from "@/components/Features";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import HowItWorks from "@/components/HowItWorks";
import Nav from "@/components/Nav";
import Stats from "@/components/Stats";
import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen font-sans overflow-x-hidden">
      <Nav />
      <Hero />
      <Stats />
      <HowItWorks />
      <Features />
      <DemoInsight />
      <FinalCTA />
      <Footer />

    </main>
  );
}
