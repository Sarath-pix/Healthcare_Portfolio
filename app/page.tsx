
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";
import Experience from "@/components/sections/Experience";
import Initiatives from "@/components/sections/Initiatives";
import Recognition from "@/components/sections/Recognition";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <About />

      <Expertise />
      
      <Experience />

      <Initiatives />

      <Recognition />

      {/* Upcoming sections */}
    </main>
  );
}
