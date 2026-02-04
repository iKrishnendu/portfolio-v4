"use client";
import Hero from "@/components/home/hero";
import Contact from "@/components/home/contact";
import About from "@/components/home/about";
import Projects from "@/components/home/projects";
import SkillsExperience from "@/components/home/skillsExperience";

export default function Home() {
  return (
    <div className="bg-background text-foreground transition-colors duration-300">
      <Hero />
      <About />
      <SkillsExperience />
      <Projects />
      <Contact />
    </div>
  );
}
