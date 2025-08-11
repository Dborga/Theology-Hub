import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { OpeningStatement } from "@/components/OpeningStatement";
import { StudyCategories } from "@/components/StudyCategories";
import { WorldReligions } from "@/components/WorldReligions";
import { Footer } from "@/components/Footer";
import { ContentGate } from "@/components/ContentGate";
import { CommentSection } from "@/components/CommentSection";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <OpeningStatement />
      <ContentGate previewLength={400}>
        <StudyCategories />
        <WorldReligions />
        <Features />
      </ContentGate>
      <div className="max-w-6xl mx-auto px-6 py-12">
        <CommentSection 
          pageSlug="home" 
          title="Community Discussion"
        />
      </div>
      <Footer />
    </div>
  );
};

export default Index;
