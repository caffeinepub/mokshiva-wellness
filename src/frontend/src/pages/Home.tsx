import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flower2,
  MapPin,
  Sun,
  Wind,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import BookingModal from "../components/BookingModal";
import { useCart } from "../context/CartContext";
import { BLOG_POSTS, CLASS_SESSIONS, PRODUCTS } from "../data/mockData";
import type { ClassSession } from "../data/mockData";
import { useScrollReveal } from "../hooks/useScrollReveal";

const SERVICES = [
  {
    icon: Flower2,
    title: "Hatha & Vinyasa Yoga",
    desc: "Expert-led sessions for all levels. Build strength, flexibility, and inner calm in our serene Jubilee Hills studio.",
    color: "bg-primary/10 text-primary",
    tag: "Yoga",
  },
  {
    icon: Zap,
    title: "Traditional Acupuncture",
    desc: "Ancient healing with modern precision. Our certified practitioners treat stress, pain, fertility, and more.",
    color: "bg-secondary/10 text-secondary",
    tag: "Healing",
  },
  {
    icon: Sun,
    title: "Organic Wellness Store",
    desc: "Handpicked A2 ghee, ancestral millets, and yoga accessories — all ethically sourced and delivered to your door.",
    color: "bg-accent/10 text-accent",
    tag: "Shop",
  },
  {
    icon: Wind,
    title: "Mindfulness & Meditation",
    desc: "Guided pranayama and meditation sessions that reset your nervous system and deepen your practice.",
    color: "bg-primary/10 text-primary",
    tag: "Mind",
  },
];

function ServiceCard({ s, index }: { s: (typeof SERVICES)[0]; index: number }) {
  const Icon = s.icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-card rounded-2xl p-6 shadow-card card-hover border border-border"
    >
      <div
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${s.color}`}
      >
        <Icon className="w-6 h-6" />
      </div>
      <Badge variant="outline" className="text-xs mb-3">
        {s.tag}
      </Badge>
      <h3 className="font-bold text-foreground text-lg mb-2">{s.title}</h3>
      <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
      <Link
        to="/services"
        className="inline-flex items-center gap-1 text-secondary font-medium text-sm mt-4 hover:gap-2 transition-all"
      >
        Learn More <ArrowRight className="w-4 h-4" />
      </Link>
    </motion.div>
  );
}

export default function Home() {
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [bookingSession, setBookingSession] = useState<ClassSession | null>(
    null,
  );
  const { addItem } = useCart();
  const ref1 = useScrollReveal();
  const ref2 = useScrollReveal();
  const ref3 = useScrollReveal();

  const visibleServices = SERVICES.slice(carouselIndex, carouselIndex + 3);
  const canPrev = carouselIndex > 0;
  const canNext = carouselIndex + 3 < SERVICES.length;

  return (
    <main className="overflow-x-hidden">
      {/* Hero */}
      <section className="relative bg-background py-8 px-4">
        <div className="container mx-auto">
          <div
            className="relative rounded-3xl overflow-hidden min-h-[520px] lg:min-h-[600px]"
            style={{ boxShadow: "0 20px 60px rgba(30,58,138,0.15)" }}
          >
            <img
              src="/assets/generated/hero-yoga-studio.dim_1600x800.jpg"
              alt="Mokshiva Wellness Studio Hyderabad"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-primary/80 via-primary/50 to-transparent" />

            {/* Lotus glow */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 opacity-20 animate-pulse-glow hidden lg:block">
              <Flower2 className="w-64 h-64 text-white" strokeWidth={0.5} />
            </div>

            <div className="relative z-10 flex flex-col justify-center h-full min-h-[520px] lg:min-h-[600px] px-8 lg:px-16 py-12 max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <Badge className="bg-accent text-accent-foreground font-semibold mb-4">
                  Jubilee Hills, Hyderabad
                </Badge>
                <h1 className="text-4xl lg:text-6xl font-extrabold text-white leading-tight mb-4">
                  Find Your
                  <br />
                  <span className="text-accent">Inner Balance</span>
                </h1>
                <p className="text-white/80 text-lg mb-8 leading-relaxed">
                  Holistic wellness through yoga, acupuncture & organic living —
                  crafted for modern Hyderabad.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to="/services">
                    <Button
                      size="lg"
                      className="bg-secondary hover:bg-secondary/90 text-white font-semibold rounded-full px-8"
                      data-ocid="hero.primary_button"
                    >
                      Book a Session
                    </Button>
                  </Link>
                  <Link to="/shop">
                    <Button
                      size="lg"
                      variant="outline"
                      className="bg-transparent border-2 border-accent text-accent hover:bg-accent hover:text-accent-foreground font-semibold rounded-full px-8"
                      data-ocid="hero.secondary_button"
                    >
                      Shop Organic
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Carousel */}
      <section className="py-20 px-4" ref={ref1}>
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-secondary border-secondary mb-3"
            >
              What We Offer
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">
              Our Services
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
              A complete ecosystem for your wellbeing — mind, body and soul.
            </p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visibleServices.map((s, i) => (
                <ServiceCard key={s.title} s={s} index={i} />
              ))}
            </div>
            <div className="flex items-center justify-center gap-4 mt-8">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCarouselIndex((p) => Math.max(0, p - 1))}
                disabled={!canPrev}
                className="rounded-full"
                data-ocid="services.pagination_prev"
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <div className="flex gap-2">
                {[0, 1].map((dot) => (
                  <button
                    type="button"
                    key={dot}
                    onClick={() => setCarouselIndex(dot)}
                    className={`w-2 h-2 rounded-full transition-colors ${
                      carouselIndex === dot ? "bg-primary" : "bg-border"
                    }`}
                  />
                ))}
              </div>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCarouselIndex((p) => Math.min(1, p + 1))}
                disabled={!canNext}
                className="rounded-full"
                data-ocid="services.pagination_next"
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Shop Teaser */}
      <section className="py-20 px-4 bg-muted" ref={ref2}>
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-secondary border-secondary mb-3"
            >
              Pure & Natural
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">
              Mindful Offerings – Organic Products
            </h2>
            <p className="text-muted-foreground mt-3 max-w-lg mx-auto">
              Handpicked products that nourish your body from the inside out.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {PRODUCTS.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-card rounded-2xl overflow-hidden shadow-card card-hover border border-border"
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
                  <h3 className="font-semibold text-foreground text-sm mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-primary">
                      ₹{product.price.toLocaleString()}
                    </span>
                    <Button
                      size="sm"
                      className="bg-secondary hover:bg-secondary/90 text-white text-xs rounded-full px-3"
                      onClick={() => addItem(product)}
                      data-ocid={`shop.primary_button.${i + 1}`}
                    >
                      Add
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/shop">
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-10 font-semibold"
                data-ocid="shop.primary_button"
              >
                View All Products <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Class Schedule Preview */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-secondary border-secondary mb-3"
            >
              Join Us
            </Badge>
            <h2 className="text-3xl lg:text-4xl font-bold text-primary">
              Class Schedule
            </h2>
            <p className="text-muted-foreground mt-3">
              Find the perfect session for your schedule
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CLASS_SESSIONS.slice(0, 6).map((cls, i) => (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="bg-card border border-border rounded-2xl p-5 card-hover shadow-card"
                data-ocid={`classes.item.${i + 1}`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <Badge
                      className={
                        cls.classType === "yoga"
                          ? "bg-primary/10 text-primary border-0"
                          : "bg-secondary/10 text-secondary border-0"
                      }
                      variant="outline"
                    >
                      {cls.classType === "yoga" ? "Yoga" : "Acupuncture"}
                    </Badge>
                  </div>
                  <span className="font-bold text-primary text-sm">
                    ₹{cls.price}
                  </span>
                </div>
                <h3 className="font-bold text-foreground mb-1">{cls.title}</h3>
                <p className="text-muted-foreground text-xs mb-3">
                  {cls.instructor}
                </p>
                <div className="text-xs text-muted-foreground space-y-1 mb-4">
                  <p>📅 {cls.dayOfWeek}</p>
                  <p>
                    🕐 {cls.time} · {cls.duration} min
                  </p>
                  <p>👤 {cls.spotsAvailable} spots left</p>
                </div>
                <Button
                  size="sm"
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-full"
                  onClick={() => setBookingSession(cls)}
                  data-ocid={`classes.primary_button.${i + 1}`}
                >
                  Book Session
                </Button>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link to="/classes">
              <Button
                size="lg"
                variant="outline"
                className="border-primary text-primary hover:bg-primary hover:text-white rounded-full px-10 font-semibold"
                data-ocid="classes.secondary_button"
              >
                Full Schedule <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Blog + Contact split */}
      <section className="py-20 px-4 bg-muted" ref={ref3}>
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Blog */}
            <div>
              <Badge
                variant="outline"
                className="text-secondary border-secondary mb-3"
              >
                Wellness Journal
              </Badge>
              <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-8">
                From Our Blog
              </h2>
              <div className="space-y-5">
                {BLOG_POSTS.map((post, i) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.1 }}
                    className="bg-card rounded-2xl overflow-hidden shadow-card border border-border flex gap-4 card-hover"
                    data-ocid={`blog.item.${i + 1}`}
                  >
                    <img
                      src={post.imageUrl}
                      alt={post.title}
                      className="w-28 h-28 object-cover shrink-0"
                    />
                    <div className="p-4">
                      <Badge variant="outline" className="text-xs mb-2">
                        {post.category}
                      </Badge>
                      <h3 className="font-semibold text-foreground text-sm leading-snug mb-1 line-clamp-2">
                        {post.title}
                      </h3>
                      <Link
                        to="/blog/$id"
                        params={{ id: post.id }}
                        className="text-secondary text-xs font-medium hover:underline inline-flex items-center gap-1"
                      >
                        Read More <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Contact card */}
            <div>
              <Badge
                variant="outline"
                className="text-secondary border-secondary mb-3"
              >
                Reach Us
              </Badge>
              <h2 className="text-2xl lg:text-3xl font-bold text-primary mb-8">
                Visit Our Studio
              </h2>
              <div className="bg-card rounded-2xl p-6 shadow-card border border-border">
                <div className="flex items-start gap-3 mb-6">
                  <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-secondary" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">
                      Mokshiva Wellness Studio
                    </p>
                    <p className="text-muted-foreground text-sm">
                      42 Jubilee Hills, Hyderabad
                    </p>
                    <p className="text-muted-foreground text-sm">
                      Telangana 500033
                    </p>
                    <p className="text-muted-foreground text-sm mt-1">
                      Mon – Sat: 6 AM – 8 PM
                    </p>
                  </div>
                </div>
                <div className="space-y-3">
                  <input
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="Your Name"
                    data-ocid="contact.input"
                  />
                  <input
                    type="email"
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                    placeholder="Email Address"
                    data-ocid="contact.input"
                  />
                  <textarea
                    className="w-full border border-border rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                    rows={3}
                    placeholder="Your message..."
                    data-ocid="contact.textarea"
                  />
                  <Link to="/contact">
                    <Button
                      className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold rounded-lg"
                      data-ocid="contact.submit_button"
                    >
                      Send Message
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <BookingModal
        session={bookingSession}
        open={!!bookingSession}
        onClose={() => setBookingSession(null)}
      />
    </main>
  );
}
