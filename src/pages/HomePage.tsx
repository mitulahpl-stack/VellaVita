import { Hero } from "../components/sections/Hero";
import { Marquee } from "../components/sections/Marquee";
import { Categories } from "../components/sections/Categories";
import { BestSellers } from "../components/sections/BestSellers";
import { Ingredients } from "../components/sections/Ingredients";
import { QuizBanner } from "../components/sections/QuizBanner";
import { Reviews } from "../components/sections/Reviews";
import { Sustainability } from "../components/sections/Sustainability";
import { InstagramGrid } from "../components/sections/InstagramGrid";
import { Newsletter } from "../components/sections/Newsletter";

export function HomePage() {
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
