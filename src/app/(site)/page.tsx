import Hero from "@/components/sections/Hero";
import FlavorShowcase from "@/components/sections/FlavorShowcase";
import Benefits from "@/components/sections/Benefits";
import SnackDay from "@/components/sections/SnackDay";
import Nutrition from "@/components/sections/Nutrition";
import BrandStory from "@/components/sections/BrandStory";
import IdeasTeaser from "@/components/sections/IdeasTeaser";
import GamesTeaser from "@/components/sections/GamesTeaser";
import ParentsTeaser from "@/components/sections/ParentsTeaser";
import CTA from "@/components/sections/CTA";

export default function Home() {
  return (
    <>
      <Hero />
      <FlavorShowcase />
      <Benefits />
      <SnackDay />
      <Nutrition />
      <BrandStory />
      <IdeasTeaser />
      <GamesTeaser />
      <ParentsTeaser />
      <CTA />
    </>
  );
}
