import { createFileRoute } from "@tanstack/react-router";
import Hero from "@/components/home/Hero";
import AboutTeaser from "@/components/home/AboutTeaser";
import Services from "@/components/home/Services";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Stats from "@/components/home/Stats";
import Testimonials from "@/components/home/Testimonials";
import CTASection from "@/components/home/CTASection";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />
      <AboutTeaser />
      <Services />
      <FeaturedProjects />
      <Stats />
      <Testimonials />
      <CTASection />
    </>
  );
}
