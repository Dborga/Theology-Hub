import { BookOpen, Heart, Mail, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sacred flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-sacred-foreground" />
              </div>
              <span className="text-xl font-serif font-bold">Theology Hub</span>
            </div>
            <p className="text-primary-foreground/80 leading-relaxed">
              Empowering believers to deepen their faith through systematic theological study 
              and spiritual reflection.
            </p>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/10" asChild>
                <a href="https://www.tiktok.com/@yeshuathelight?_t=ZP-8ymWoHrUlF1&_r=1" target="_blank" rel="noopener noreferrer">
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                  </svg>
                </a>
              </Button>
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Github className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm" className="text-primary-foreground hover:bg-primary-foreground/10">
                <Mail className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Study */}
          <div className="space-y-4">
            <h3 className="font-serif font-semibold text-lg">Study</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Scripture Explorer</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Bible Reading Plans</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Commentaries</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Study Groups</a></li>
            </ul>
          </div>

          {/* Resources */}
          <div className="space-y-4">
            <h3 className="font-serif font-semibold text-lg">Resources</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Theology Library</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Study Notes</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Prayer Journal</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Mobile App</a></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h3 className="font-serif font-semibold text-lg">Support</h3>
            <ul className="space-y-2 text-primary-foreground/80">
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Feedback</a></li>
            </ul>
          </div>
        </div>

        <hr className="border-primary-foreground/20 my-8" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-primary-foreground/60 text-sm">
            © 2024 Theology Hub. Made with <Heart className="w-4 h-4 inline text-sacred mx-1" /> for the faith community.
          </p>
          <div className="flex items-center gap-6 text-sm text-primary-foreground/60">
            <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};