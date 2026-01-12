import { useCart } from "@/contexts/CartContext";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Minus, Plus, X, ShoppingBag, Loader2 } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { motion, AnimatePresence } from "framer-motion";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";
import { toast } from "sonner";

export default function CartSidebar() {
  const { items, isOpen, setIsOpen, removeItem, updateQuantity, subtotal } = useCart();
  const { isAuthenticated } = useAuth();

  const createCheckout = trpc.checkout.createSession.useMutation({
    onSuccess: (data) => {
      if (data.url) {
        toast.success("Redirecting to checkout...");
        window.open(data.url, "_blank");
      }
    },
    onError: (error) => {
      toast.error(error.message || "Failed to create checkout session");
    },
  });

  const handleCheckout = () => {
    if (!isAuthenticated) {
      toast.error("Please sign in to checkout");
      window.location.href = getLoginUrl();
      return;
    }

    const checkoutItems = items.map((item) => ({
      productId: String(item.id),
      name: item.name,
      price: item.price,
      quantity: item.quantity,
      image: item.image,
    }));

    createCheckout.mutate({ items: checkoutItems });
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetContent className="w-full sm:max-w-md flex flex-col p-0 border-l border-border bg-background">
        <SheetHeader className="px-6 py-4 border-b border-border">
          <SheetTitle className="font-display text-2xl uppercase tracking-tight flex items-center gap-2">
            Your Vision <span className="text-muted-foreground text-sm font-mono normal-case">({items.length} items)</span>
          </SheetTitle>
        </SheetHeader>

        <ScrollArea className="flex-1 px-6">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[50vh] text-center space-y-4">
              <ShoppingBag className="w-12 h-12 text-muted-foreground/30" />
              <p className="font-display uppercase text-lg text-muted-foreground">Your cart is empty</p>
              <Button 
                variant="outline" 
                onClick={() => setIsOpen(false)}
                className="font-display uppercase tracking-widest text-xs"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <div className="py-6 space-y-8">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="flex gap-4"
                  >
                    <div className="w-24 h-32 bg-secondary flex-shrink-0 overflow-hidden">
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 flex flex-col justify-between py-1">
                      <div>
                        <div className="flex justify-between items-start mb-1">
                          <h4 className="font-display font-bold uppercase text-lg leading-none">{item.name}</h4>
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="font-mono text-xs text-muted-foreground uppercase mb-2">{item.category}</p>
                        <p className="font-mono text-sm">${item.price}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 flex items-center justify-center border border-border hover:bg-secondary transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-mono text-sm w-4 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 flex items-center justify-center border border-border hover:bg-secondary transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </ScrollArea>

        {items.length > 0 && (
          <div className="border-t border-border p-6 bg-background space-y-4">
            <div className="flex justify-between items-center font-display uppercase text-lg font-bold">
              <span>Subtotal</span>
              <span>${subtotal}</span>
            </div>
            <p className="text-xs text-muted-foreground font-mono text-center">
              Shipping & taxes calculated at checkout
            </p>
            <Button 
              onClick={handleCheckout}
              disabled={createCheckout.isPending}
              className="w-full h-12 bg-primary text-primary-foreground hover:bg-primary/90 rounded-none font-display uppercase tracking-widest text-sm"
            >
              {createCheckout.isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Processing...
                </>
              ) : (
                "Checkout"
              )}
            </Button>
            {!isAuthenticated && (
              <p className="text-xs text-muted-foreground font-mono text-center">
                You'll need to sign in to complete your purchase
              </p>
            )}
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
