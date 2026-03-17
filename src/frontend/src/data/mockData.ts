export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  description: string;
  imageUrl: string;
  stockCount: number;
}

export interface ClassSession {
  id: string;
  title: string;
  classType: "yoga" | "acupuncture";
  instructor: string;
  dayOfWeek: string;
  time: string;
  duration: number;
  spotsAvailable: number;
  price: number;
  description: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishedAt: string;
  imageUrl: string;
  category: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Pure A2 Ghee",
    price: 899,
    category: "Organic Foods",
    description:
      "Hand-crafted from Gir cow milk using traditional Bilona method. Rich in nutrients and gut-healing properties.",
    imageUrl: "/assets/generated/product-ghee.dim_400x400.jpg",
    stockCount: 50,
  },
  {
    id: "p2",
    name: "Foxtail Millet",
    price: 349,
    category: "Millets",
    description:
      "Ancient grain rich in iron, calcium and fibre. Ideal for diabetics and weight management. Sourced from organic farms.",
    imageUrl: "/assets/generated/product-foxtail-millet.dim_400x400.jpg",
    stockCount: 100,
  },
  {
    id: "p3",
    name: "Kodo Millet",
    price: 299,
    category: "Millets",
    description:
      "High antioxidant millet with anti-diabetic properties. Gluten-free and easy to digest. Perfect for daily meals.",
    imageUrl: "/assets/generated/product-kodo-millet.dim_400x400.jpg",
    stockCount: 80,
  },
  {
    id: "p4",
    name: "Barnyard Millet",
    price: 329,
    category: "Millets",
    description:
      "Fastest growing millet with the highest fibre content. Helps in weight loss and improves digestion.",
    imageUrl: "/assets/generated/product-barnyard-millet.dim_400x400.jpg",
    stockCount: 70,
  },
  {
    id: "p5",
    name: "Premium Yoga Mat",
    price: 1499,
    category: "Yoga Accessories",
    description:
      "6mm thick non-slip cork surface mat with natural rubber base. Anti-microbial and eco-friendly. Perfect grip every pose.",
    imageUrl: "/assets/generated/product-yoga-mat.dim_400x400.jpg",
    stockCount: 30,
  },
  {
    id: "p6",
    name: "Cork Yoga Block",
    price: 599,
    category: "Yoga Accessories",
    description:
      "Solid natural cork block providing superior support and stability. Lightweight yet sturdy for all practice levels.",
    imageUrl: "/assets/generated/product-cork-block.dim_400x400.jpg",
    stockCount: 45,
  },
];

export const CLASS_SESSIONS: ClassSession[] = [
  {
    id: "c1",
    title: "Morning Hatha Yoga",
    classType: "yoga",
    instructor: "Priya Sharma",
    dayOfWeek: "Mon, Wed, Fri",
    time: "7:00 AM",
    duration: 60,
    spotsAvailable: 12,
    price: 499,
    description:
      "A grounding practice focusing on alignment and breath. Perfect for all levels to start the day with clarity and intention.",
  },
  {
    id: "c2",
    title: "Evening Vinyasa Flow",
    classType: "yoga",
    instructor: "Arjun Nair",
    dayOfWeek: "Tue, Thu",
    time: "6:00 PM",
    duration: 75,
    spotsAvailable: 10,
    price: 599,
    description:
      "Dynamic flow linking breath to movement. Builds strength, flexibility and releases the day's tensions.",
  },
  {
    id: "c3",
    title: "Weekend Yin Yoga",
    classType: "yoga",
    instructor: "Meera Reddy",
    dayOfWeek: "Saturday",
    time: "8:00 AM",
    duration: 90,
    spotsAvailable: 15,
    price: 699,
    description:
      "Deep passive stretches held for 3-5 minutes each. Targets connective tissues and promotes deep relaxation.",
  },
  {
    id: "c4",
    title: "Acupuncture: Stress Relief",
    classType: "acupuncture",
    instructor: "Dr. Vikram Shetty",
    dayOfWeek: "Mon, Thu",
    time: "10:00 AM",
    duration: 60,
    spotsAvailable: 6,
    price: 1200,
    description:
      "Targeted acupuncture protocol to calm the nervous system, reduce cortisol and restore energetic balance.",
  },
  {
    id: "c5",
    title: "Fertility Acupuncture",
    classType: "acupuncture",
    instructor: "Dr. Ananya Iyer",
    dayOfWeek: "Wednesday",
    time: "11:00 AM",
    duration: 75,
    spotsAvailable: 4,
    price: 1800,
    description:
      "Specialised protocol to regulate hormones, improve circulation and support reproductive health naturally.",
  },
  {
    id: "c6",
    title: "Pain Management Acu",
    classType: "acupuncture",
    instructor: "Dr. Vikram Shetty",
    dayOfWeek: "Friday",
    time: "3:00 PM",
    duration: 60,
    spotsAvailable: 6,
    price: 1400,
    description:
      "Evidence-based acupuncture for chronic and acute pain relief. Effective for back pain, migraines and joint discomfort.",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    title: "5 Morning Rituals That Transform Your Entire Day",
    excerpt:
      "How ancient Ayurvedic wisdom combined with modern yoga practices can set a powerful tone for your day — and why the first 30 minutes matter most.",
    content:
      "Starting your day with intention creates a ripple effect that touches every moment thereafter. At Mokshiva, we believe in the power of morning rituals rooted in ancient wisdom...",
    author: "Priya Sharma",
    publishedAt: "2026-03-10",
    imageUrl: "/assets/generated/blog-meditation.dim_600x400.jpg",
    category: "Wellness",
  },
  {
    id: "b2",
    title: "The Science Behind Acupuncture for Stress Relief",
    excerpt:
      "Modern research confirms what traditional Chinese medicine has known for millennia: acupuncture powerfully resets the nervous system and reduces cortisol levels.",
    content:
      "Recent neuroimaging studies have revealed that acupuncture causes measurable changes in brain regions associated with stress processing...",
    author: "Dr. Vikram Shetty",
    publishedAt: "2026-03-03",
    imageUrl: "/assets/generated/blog-acupuncture.dim_600x400.jpg",
    category: "Acupuncture",
  },
  {
    id: "b3",
    title: "Why Millets Are India's Original Superfoods",
    excerpt:
      "Before quinoa and chia seeds arrived on Indian shelves, our ancestors thrived on millets. A deep dive into their nutritional power and how to cook them.",
    content:
      "Millets have been cultivated on the Indian subcontinent for over 10,000 years. These humble grains are nutritional powerhouses...",
    author: "Meera Reddy",
    publishedAt: "2026-02-24",
    imageUrl: "/assets/generated/blog-nutrition.dim_600x400.jpg",
    category: "Nutrition",
  },
];

export const SCHEDULE: Record<string, ClassSession[]> = {
  Monday: [CLASS_SESSIONS[0], CLASS_SESSIONS[3]],
  Tuesday: [CLASS_SESSIONS[1]],
  Wednesday: [CLASS_SESSIONS[0], CLASS_SESSIONS[4]],
  Thursday: [CLASS_SESSIONS[1], CLASS_SESSIONS[3]],
  Friday: [CLASS_SESSIONS[0], CLASS_SESSIONS[5]],
  Saturday: [CLASS_SESSIONS[2]],
  Sunday: [],
};
