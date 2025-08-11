import { Button } from "@/components/ui/button";
import { BookOpen, Menu, User } from "lucide-react";
import { useState } from "react";

export const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: "Study", href: "#study" },
    { name: "Library", href: "#library" },
    { name: "Notes", href: "#notes" },
    { name: "Prayer", href: "#prayer" },
    { name: "About", href: "#about" }
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-divine flex items-center justify-center shadow-sacred">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-serif font-bold text-foreground">
              Theology Hub
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-muted-foreground hover:text-primary transition-colors font-medium"
              >
                {item.name}
              </a>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" className="hidden sm:flex" asChild>
              <a href="/auth">Sign In</a>
            </Button>
            <Button size="sm" className="sacred-button" asChild>
              <a href="/auth">Sign Up</a>
            </Button>
            
            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <div className="flex flex-col space-y-3">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-muted-foreground hover:text-primary transition-colors py-2"
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <hr className="border-border my-2" />
              <Button variant="ghost" size="sm" className="justify-start" asChild>
                <a href="/auth">
                  <User className="w-4 h-4 mr-2" />
                  Sign In
                </a>
              </Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};