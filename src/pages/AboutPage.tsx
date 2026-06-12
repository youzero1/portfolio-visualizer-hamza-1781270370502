import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Experience from '@/components/sections/Experience';
import Testimonials from '@/components/sections/Testimonials';
import Stats from '@/components/sections/Stats';

export default function AboutPage() {
  return (
    <div className="pt-32">
      <About />
      <Stats />
      <Skills />
      <Experience />
      <Testimonials />
    </div>
  );
}
