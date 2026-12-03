
import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Expertise from "@/components/sections/Expertise";

export default function Home() {
  return (
    <main>
      <Navbar />

      <Hero />

      <About />

      <Expertise />

      {/* Upcoming sections */}
    </main>
  );
}
