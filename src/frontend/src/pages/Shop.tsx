import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useCart } from "../context/CartContext";
import { PRODUCTS } from "../data/mockData";

const CATEGORIES = ["All", "Organic Foods", "Millets", "Yoga Accessories"];

export default function Shop() {
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const { items, addItem, removeItem, updateQuantity, total, count } =
    useCart();

  const filtered =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

  return (
    <main>
      <section className="bg-primary text-white py-20 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Badge className="bg-white/20 text-white border-0 mb-4">
              Organic Wellness
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">
              Mindful Offerings
            </h1>
            <p className="text-white/80 text-lg">
              Pure, ethically-sourced products to nourish your body and support
              your practice.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <Button
                  key={cat}
                  variant={activeCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-full text-xs ${activeCategory === cat ? "bg-primary text-white" : "border-border"}`}
                  data-ocid="shop.tab"
                >
                  {cat}
                </Button>
              ))}
            </div>
            <Button
              variant="outline"
              className="flex items-center gap-2 rounded-full border-secondary text-secondary hover:bg-secondary hover:text-white"
              onClick={() => setCartOpen(true)}
              data-ocid="shop.open_modal_button"
            >
              <ShoppingCart className="w-4 h-4" />
              Cart{" "}
              {count > 0 && (
                <Badge className="bg-secondary text-white ml-1">{count}</Badge>
              )}
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card border border-border card-hover"
                data-ocid={`shop.item.${i + 1}`}
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.imageUrl}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <p className="text-xs text-muted-foreground mb-1">
                    {product.category}
                  </p>
                  <h3 className="font-semibold text-foreground text-sm mb-1">
                    {product.name}
                  </h3>
                  <p className="text-muted-foreground text-xs mb-3 line-clamp-2">
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary">
                      ₹{product.price.toLocaleString()}
                    </span>
                    <Button
                      size="sm"
                      className="bg-secondary hover:bg-secondary/90 text-white text-xs rounded-full px-3"
                      onClick={() => {
                        addItem(product);
                        toast.success(`${product.name} added to cart`);
                      }}
                      data-ocid={`shop.primary_button.${i + 1}`}
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Cart Drawer */}
      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent
          className="w-full sm:max-w-md flex flex-col"
          data-ocid="shop.sheet"
        >
          <SheetHeader>
            <SheetTitle className="flex items-center gap-2 text-primary">
              <ShoppingCart className="w-5 h-5" /> Your Cart ({count})
            </SheetTitle>
          </SheetHeader>
          <Separator className="my-4" />

          {items.length === 0 ? (
            <div
              className="flex-1 flex flex-col items-center justify-center gap-4 text-center"
              data-ocid="shop.empty_state"
            >
              <ShoppingBag className="w-16 h-16 text-muted-foreground/40" />
              <p className="text-muted-foreground">Your cart is empty</p>
              <Button
                variant="outline"
                onClick={() => setCartOpen(false)}
                className="rounded-full"
              >
                Continue Shopping
              </Button>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-auto space-y-4">
                {items.map((item, i) => (
                  <div
                    key={item.product.id}
                    className="flex gap-3 items-center"
                    data-ocid={`shop.row.${i + 1}`}
                  >
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-lg shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm text-foreground truncate">
                        {item.product.name}
                      </p>
                      <p className="text-primary font-bold text-sm">
                        ₹{item.product.price.toLocaleString()}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-6 h-6 rounded-full"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                        >
                          <Minus className="w-3 h-3" />
                        </Button>
                        <span className="text-sm font-medium w-6 text-center">
                          {item.quantity}
                        </span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="w-6 h-6 rounded-full"
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                        >
                          <Plus className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="shrink-0 text-destructive hover:text-destructive"
                      onClick={() => removeItem(item.product.id)}
                      data-ocid={`shop.delete_button.${i + 1}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                ))}
              </div>

              <div className="border-t border-border pt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="font-bold text-xl text-primary">
                    ₹{total.toLocaleString()}
                  </span>
                </div>
                <Button
                  className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold rounded-full"
                  size="lg"
                  data-ocid="shop.submit_button"
                >
                  Proceed to Checkout
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>
    </main>
  );
}
