

import { HeroSection } from "../components/HeroSection";
import { Objectives } from "../components/Objectives";
import { Clients } from "../components/Clients";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <>
      <HeroSection />
      <Objectives />
      <Clients />
      <Footer />
      
    </>
  );
}