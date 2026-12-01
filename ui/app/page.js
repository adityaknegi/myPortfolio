"use client";

import { useEffect, useRef, useState } from "react";
import Header from "@/components/common/header";
import Hero from "@/components/HomePage/home";
import About from "@/components/HomePage/AboutMe";
import Work from "@/components/HomePage/Journey";
import Experiments from "@/components/HomePage/Experiments";
import Contact from "@/components/HomePage/Contact";
import Footer from "@/components/Footer/Footer";
import ResumeModal from "@/components/common/ResumeModal";

export default function IndexPage() {
  const [resumeOpen, setResumeOpen] = useState(false);

  const sectionRefs = {
    home: useRef(null),
    about: useRef(null),
    work: useRef(null),
    experiments: useRef(null),
    contact: useRef(null),
  };

  useEffect(() => {
    const hash = window?.location?.hash;
    if (hash) {
      setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' }), 100);
    }
  }, []);

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)', color: 'var(--text-primary)' }}>
      <Header sectionRefs={sectionRefs} onResumeClick={() => setResumeOpen(true)} />
      <main>
        <Hero sectionRef={sectionRefs.home} />
        <About sectionRef={sectionRefs.about} />
        <Work sectionRef={sectionRefs.work} />
        <Experiments sectionRef={sectionRefs.experiments} />
        <Contact sectionRef={sectionRefs.contact} />
      </main>
      <Footer />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
