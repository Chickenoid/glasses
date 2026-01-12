import { motion } from "framer-motion";
import { Product } from "@/lib/products";
import { Button } from "@/components/ui/button";
import { useCart } from "@/contexts/CartContext";

export default function ProductCard({ product, index }: { product: Product; index: number }) {
  const { addItem } = useCart();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden bg-secondary mb-4">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
        />
        
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
        
        {/* Quick Add Button */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out">
          <Button 
            onClick={(e) => {
              e.stopPropagation();
              addItem(product);
            }}
            className="w-full bg-white text-black hover:bg-white/90 font-display uppercase tracking-widest text-xs h-10 rounded-none border-none"
          >
            Quick Add — ${product.price}
          </Button>
        </div>
      </div>

      <div className="flex justify-between items-start">
        <div>
          <h3 className="font-display font-bold text-lg uppercase tracking-tight leading-none mb-1">
            {product.name}
          </h3>
          <p className="font-mono text-xs text-muted-foreground uppercase">
            {product.category}
          </p>
        </div>
        <span className="font-mono text-sm">${product.price}</span>
      </div>
    </motion.div>
  );
}
