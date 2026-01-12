import { motion } from "framer-motion";
import { XCircle, ArrowLeft, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function CheckoutCancel() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md w-full text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="w-20 h-20 bg-muted rounded-full flex items-center justify-center mx-auto mb-8"
        >
          <XCircle className="w-10 h-10 text-muted-foreground" />
        </motion.div>

        <h1 className="text-4xl md:text-5xl font-display font-bold uppercase tracking-tighter mb-4">
          Checkout Cancelled
        </h1>

        <p className="text-lg text-muted-foreground mb-8">
          Your order was not completed. Don't worry, your cart items are still saved.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/">
            <Button
              variant="outline"
              className="rounded-none border-black font-display uppercase tracking-widest"
            >
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Shop
            </Button>
          </Link>
          <Link href="/">
            <Button className="rounded-none bg-black text-white hover:bg-black/90 font-display uppercase tracking-widest">
              <ShoppingBag className="w-4 h-4 mr-2" /> View Cart
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
