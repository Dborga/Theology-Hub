import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { OpeningStatement } from "@/components/OpeningStatement";
import { StudyCategories } from "@/components/StudyCategories";
import { WorldReligions } from "@/components/WorldReligions";
import { Footer } from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <OpeningStatement />
      <StudyCategories />
      <WorldReligions />
      <Features />
      <Footer />
    </div>
  );
};

export default Index;
