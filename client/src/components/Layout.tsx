import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { ShoppingBag, Search, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { setIsOpen, totalItems } = useCart();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground selection:bg-primary selection:text-primary-foreground">
      {/* Navigation */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/90 backdrop-blur-md py-4 border-b border-border" : "bg-transparent py-6"
        }`}
      >
        <div className="container flex items-center justify-between">
          {/* Mobile Menu Button */}
          <button 
            className="lg:hidden p-2"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* Logo */}
          <Link href="/">
            <a className="text-3xl font-display font-bold tracking-tighter uppercase z-50 relative">
              VISIONARY
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-8 font-display uppercase tracking-widest text-sm">
            <Link href="/"><a className="hover:text-muted-foreground transition-colors">Shop</a></Link>
            <Link href="/"><a className="hover:text-muted-foreground transition-colors">Collections</a></Link>
            <Link href="/"><a className="hover:text-muted-foreground transition-colors">About</a></Link>
            <Link href="/"><a className="hover:text-muted-foreground transition-colors">Journal</a></Link>
          </nav>

          {/* Icons */}
          <div className="flex items-center gap-4">
            <button className="p-2 hover:opacity-70 transition-opacity">
              <Search className="w-5 h-5" />
            </button>
            <button 
              className="p-2 hover:opacity-70 transition-opacity relative"
              onClick={() => setIsOpen(true)}
            >
              <ShoppingBag className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute top-0 right-0 w-4 h-4 bg-primary text-primary-foreground rounded-full text-[10px] flex items-center justify-center font-mono">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "-100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "-100%" }}
            transition={{ type: "tween", duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-background flex flex-col p-6 lg:hidden"
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-3xl font-display font-bold uppercase">Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-8 h-8" />
              </button>
            </div>
            <nav className="flex flex-col gap-6 text-4xl font-display uppercase font-bold">
              <Link href="/"><a className="hover:text-muted-foreground">Shop</a></Link>
              <Link href="/"><a className="hover:text-muted-foreground">Collections</a></Link>
              <Link href="/"><a className="hover:text-muted-foreground">About</a></Link>
              <Link href="/"><a className="hover:text-muted-foreground">Journal</a></Link>
            </nav>
            <div className="mt-auto border-t border-border pt-8">
              <p className="font-mono text-sm text-muted-foreground mb-4">CONTACT US</p>
              <p className="text-lg">hello@visionary.com</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-0">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-20">
        <div className="container grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2">
            <h3 className="text-4xl font-display font-bold uppercase mb-6 tracking-tighter">
              Define Your Vision
            </h3>
            <p className="text-muted-foreground max-w-md mb-8 font-light">
              Join our newsletter for exclusive drops and behind-the-scenes content.
            </p>
            <div className="flex gap-0 border-b border-primary-foreground/30 pb-2 max-w-md">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="bg-transparent border-none outline-none flex-grow placeholder:text-primary-foreground/50 font-mono text-sm"
              />
              <button className="font-display uppercase tracking-widest text-sm hover:text-muted-foreground transition-colors">
                Subscribe
              </button>
            </div>
          </div>

          <div>
            <h4 className="font-mono text-xs text-primary-foreground/50 mb-6 uppercase">Shop</h4>
            <ul className="space-y-3 font-display uppercase tracking-wide text-sm">
              <li><a href="#" className="hover:text-primary-foreground/70 transition-colors">Optical</a></li>
              <li><a href="#" className="hover:text-primary-foreground/70 transition-colors">Sun</a></li>
              <li><a href="#" className="hover:text-primary-foreground/70 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-primary-foreground/70 transition-colors">Best Sellers</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-mono text-xs text-primary-foreground/50 mb-6 uppercase">Social</h4>
            <ul className="space-y-3 font-display uppercase tracking-wide text-sm">
              <li><a href="#" className="hover:text-primary-foreground/70 transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-primary-foreground/70 transition-colors">TikTok</a></li>
              <li><a href="#" className="hover:text-primary-foreground/70 transition-colors">Pinterest</a></li>
            </ul>
          </div>
        </div>
        <div className="container mt-20 pt-8 border-t border-primary-foreground/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-mono text-primary-foreground/40">
          <p>© 2026 VISIONARY EYEWEAR. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <a href="#">PRIVACY</a>
            <a href="#">TERMS</a>
            <a href="#">ACCESSIBILITY</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
