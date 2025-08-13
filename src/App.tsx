import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import Index from "./pages/Index";
import { ScienceTheologyPage } from "./pages/ScienceTheologyPage";
import WorldReligionsStudyPage from "./pages/WorldReligionsStudyPage";
import ScriptureExplorerPage from "./pages/ScriptureExplorerPage";
import SymbolismSocietyPage from "./pages/SymbolismSocietyPage";
import PrayerJournalPage from "./pages/PrayerJournalPage";
import WhyChristianityPage from "./pages/WhyChristianityPage";
import StudyPlansPage from "./pages/StudyPlansPage";
import { AuthPage } from "./pages/AuthPage";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage";
import TermsOfServicePage from "./pages/TermsOfServicePage";
import CookiePolicyPage from "./pages/CookiePolicyPage";
import ContactPage from "./pages/ContactPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/science-theology" element={<ScienceTheologyPage />} />
            <Route path="/world-religions-study" element={<WorldReligionsStudyPage />} />
            <Route path="/scripture-explorer" element={<ScriptureExplorerPage />} />
            <Route path="/symbolism-society" element={<SymbolismSocietyPage />} />
            <Route path="/prayer-journal" element={<PrayerJournalPage />} />
            <Route path="/why-christianity" element={<WhyChristianityPage />} />
            <Route path="/study-plans" element={<StudyPlansPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms-of-service" element={<TermsOfServicePage />} />
            <Route path="/cookie-policy" element={<CookiePolicyPage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
