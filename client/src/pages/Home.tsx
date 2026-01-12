import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { products } from "@/lib/products";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Home() {
  // Use the most striking image for the hero
  const heroImage = "/images/product-2.webp"; 

  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative h-screen w-full overflow-hidden bg-black text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Hero Eyewear" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        </div>

        <div className="relative z-10 container h-full flex flex-col justify-end pb-24 md:pb-32">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold uppercase tracking-tighter leading-[0.9] mb-6">
              Define <br />
              <span className="text-stroke text-transparent">Your Vision</span>
            </h1>
            <div className="flex flex-col md:flex-row items-start md:items-center gap-8">
              <p className="max-w-md text-lg font-light text-gray-300">
                Handcrafted frames for the bold. Designed in Italy, worn by the fearless.
              </p>
              <Button size="lg" className="bg-white text-black hover:bg-white/90 rounded-none px-8 py-6 font-display uppercase tracking-widest text-sm">
                Shop Collection
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Marquee Section */}
      <div className="bg-primary text-primary-foreground py-4 overflow-hidden whitespace-nowrap border-y border-white/10">
        <motion.div 
          className="inline-block font-display font-bold text-xl uppercase tracking-widest"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          Free Shipping Worldwide — Handcrafted in Italy — 1 Year Warranty — Free Shipping Worldwide — Handcrafted in Italy — 1 Year Warranty — 
        </motion.div>
      </div>

      {/* Product Grid */}
      <section className="py-24 bg-background">
        <div className="container">
          <div className="flex justify-between items-end mb-16">
            <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter">
              New Arrivals
            </h2>
            <a href="#" className="hidden md:flex items-center gap-2 font-mono text-sm uppercase hover:text-muted-foreground transition-colors">
              View All <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
            {products.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
          
          <div className="mt-16 text-center md:hidden">
            <Button variant="outline" className="rounded-none border-black text-black font-display uppercase tracking-widest">
              View All Products
            </Button>
          </div>
        </div>
      </section>

      {/* Brand Story / Editorial Section */}
      <section className="py-24 bg-secondary text-secondary-foreground overflow-hidden">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
              >
                <h2 className="text-4xl md:text-6xl font-display font-bold uppercase tracking-tighter mb-8 leading-none">
                  Not For <br />
                  Everyone.
                </h2>
                <div className="space-y-6 text-lg font-light max-w-md">
                  <p>
                    We don't make glasses for the masses. We make statement pieces for those who aren't afraid to be seen.
                  </p>
                  <p>
                    Each frame is carved from premium Italian acetate, polished by hand for 72 hours, and fitted with lenses that offer clarity as sharp as your style.
                  </p>
                </div>
                <div className="mt-10">
                  <a href="#" className="inline-block border-b border-black pb-1 font-display uppercase tracking-widest hover:opacity-60 transition-opacity">
                    Read Our Story
                  </a>
                </div>
              </motion.div>
            </div>
            <div className="order-1 lg:order-2 relative">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="aspect-square bg-gray-200 relative overflow-hidden"
              >
                 <img 
                  src="/images/product-7.jpg" 
                  alt="Craftsmanship" 
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
