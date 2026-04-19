import { Hero } from "@/src/components/sections/Hero";
import { Marquee } from "@/src/components/sections/Marquee";
import { Categories } from "@/src/components/sections/Categories";
import { BestSellers } from "@/src/components/sections/BestSellers";
import { Ingredients } from "@/src/components/sections/Ingredients";
import { QuizBanner } from "@/src/components/sections/QuizBanner";
import { Reviews } from "@/src/components/sections/Reviews";
import { Sustainability } from "@/src/components/sections/Sustainability";
import { InstagramGrid } from "@/src/components/sections/InstagramGrid";
import { Newsletter } from "@/src/components/sections/Newsletter";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Categories />
      <BestSellers />
      <Ingredients />
      <QuizBanner />
      <Reviews />
      <Sustainability />
      <InstagramGrid />
      <Newsletter />
    </>
  );
}
