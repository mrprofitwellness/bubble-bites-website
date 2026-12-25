import Hero from "@/components/sections/Hero";
import FlavorShowcase from "@/components/sections/FlavorShowcase";
import Benefits from "@/components/sections/Benefits";
import SnackDay from "@/components/sections/SnackDay";
import Inside from "@/components/sections/Inside";
import Nutrition from "@/components/sections/Nutrition";
import BrandStory from "@/components/sections/BrandStory";
import WhichBar from "@/components/sections/WhichBar";
import WrapperTeaser from "@/components/sections/WrapperTeaser";
import GamesTeaser from "@/components/sections/GamesTeaser";
import ParentsTeaser from "@/components/sections/ParentsTeaser";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <FlavorShowcase />
      <WhichBar />
      <Benefits />
      <Inside />
      <Nutrition />
      <SnackDay />
      <WrapperTeaser />
      <GamesTeaser />
      <BrandStory />
      <ParentsTeaser />
      <CTA />
    </>
  );
}
