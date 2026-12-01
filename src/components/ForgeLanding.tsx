"use client";

import { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Programs } from "@/components/Programs";
import { Trainers } from "@/components/Trainers";
import { Membership } from "@/components/Membership";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export function ForgeLanding() {
  const [selectedInterest, setSelectedInterest] = useState<string>(
    "General Gym Enquiry"
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#090909] text-white">
      <Navbar />
      <main id="main-content" className="flex-1">
        <Hero />
        <About />
        <Programs onSelectInterest={setSelectedInterest} />
        <Trainers />
        <Membership onSelectPlan={setSelectedInterest} />
        <Gallery />
        <Testimonials />
        <Contact
          selectedInterest={selectedInterest}
          onInterestChange={setSelectedInterest}
        />
      </main>
      <Footer />
    </div>
  );
}
