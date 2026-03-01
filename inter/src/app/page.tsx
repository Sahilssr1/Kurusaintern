import { HeroSection } from "@/components/home/hero-section";
import { StorySection } from "@/components/home/story-section";
import { ShowcaseSection } from "@/components/home/showcase-section";
import { TestimonialsSection } from "@/components/home/testimonials-section";
import { StaggerTestimonials } from "@/components/ui/stagger-testimonials";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen w-full">
      <HeroSection />
      <StorySection />
      <ShowcaseSection />
      <TestimonialsSection />
      <StaggerTestimonials />
    </div>
  );
}
