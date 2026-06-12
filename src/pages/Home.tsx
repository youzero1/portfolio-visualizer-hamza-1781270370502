import Hero from '@/components/sections/Hero';
import Marquee from '@/components/sections/Marquee';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Stats from '@/components/sections/Stats';
import Testimonials from '@/components/sections/Testimonials';
import Blog from '@/components/sections/Blog';
import CTA from '@/components/sections/CTA';

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Projects limit={3} />
      <Skills />
      <Stats />
      <Experience />
      <Testimonials />
      <Blog />
      <CTA />
    </>
  );
}
