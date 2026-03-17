import { Badge } from "@/components/ui/badge";
import { Flower2, Heart, Leaf, Users } from "lucide-react";
import { motion } from "motion/react";

const VALUES = [
  {
    icon: Flower2,
    title: "Rooted in Tradition",
    desc: "We draw from 5,000 years of yoga and Ayurvedic wisdom, adapting it thoughtfully for modern life.",
  },
  {
    icon: Heart,
    title: "Heartfelt Care",
    desc: "Every session, every product is delivered with intention and genuine care for your wellbeing.",
  },
  {
    icon: Leaf,
    title: "Organic Integrity",
    desc: "We source only certified organic, ethically produced goods — no compromises, ever.",
  },
  {
    icon: Users,
    title: "Community First",
    desc: "Mokshiva is a community of seekers. We grow together, support each other, and celebrate every step.",
  },
];

const TEAM = [
  { name: "Priya Sharma", role: "Head Yoga Instructor", exp: "12 years" },
  { name: "Dr. Vikram Shetty", role: "Senior Acupuncturist", exp: "15 years" },
  { name: "Meera Reddy", role: "Yin Yoga & Mindfulness", exp: "9 years" },
  { name: "Dr. Ananya Iyer", role: "Fertility Acupuncturist", exp: "11 years" },
  { name: "Arjun Nair", role: "Vinyasa Instructor", exp: "8 years" },
];

export default function About() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-primary text-white py-24 px-4">
        <div className="container mx-auto max-w-3xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <Badge className="bg-white/20 text-white border-0 mb-4">
              Our Story
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-6">
              Born in Hyderabad,
              <br />
              Rooted in Wellness
            </h1>
            <p className="text-white/80 text-lg leading-relaxed">
              Mokshiva Wellness was founded in 2018 with one belief: that
              genuine health is available to everyone. We blend ancient Indian
              healing traditions with modern science in the heart of Jubilee
              Hills.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                variant="outline"
                className="text-secondary border-secondary mb-4"
              >
                The Beginning
              </Badge>
              <h2 className="text-3xl font-bold text-primary mb-6">
                A Vision of Holistic Living
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founder Priya Sharma returned from her training in Rishikesh
                  and Pune with a singular mission — to create a space in
                  Hyderabad that felt like a true sanctuary. Not a gym. Not a
                  clinic. A home for healing.
                </p>
                <p>
                  She partnered with Dr. Vikram Shetty, an acupuncturist trained
                  in both Traditional Chinese Medicine and Ayurveda, and
                  together they opened the first Mokshiva studio at 42 Jubilee
                  Hills in 2018.
                </p>
                <p>
                  Today, Mokshiva serves over 800 members, hosts 40+ classes per
                  week, and ships organic products across India — still guided
                  by those original principles of quality, authenticity, and
                  care.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <img
                src="/assets/generated/about-studio.dim_800x500.jpg"
                alt="Mokshiva Wellness Studio Hyderabad"
                className="rounded-3xl shadow-hero w-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 px-4 bg-muted">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-secondary border-secondary mb-3"
            >
              What We Stand For
            </Badge>
            <h2 className="text-3xl font-bold text-primary">Our Core Values</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="bg-card rounded-2xl p-6 shadow-card border border-border text-center card-hover"
                >
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{v.title}</h3>
                  <p className="text-muted-foreground text-sm">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <Badge
              variant="outline"
              className="text-secondary border-secondary mb-3"
            >
              The Healers
            </Badge>
            <h2 className="text-3xl font-bold text-primary">Meet Our Team</h2>
            <p className="text-muted-foreground mt-3">
              Certified practitioners with decades of combined experience
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
            {TEAM.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-card rounded-2xl p-6 text-center shadow-card border border-border card-hover"
              >
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-3">
                  <span className="text-primary font-bold text-xl">
                    {member.name.charAt(0)}
                  </span>
                </div>
                <h3 className="font-bold text-foreground text-sm">
                  {member.name}
                </h3>
                <p className="text-secondary text-xs mt-1">{member.role}</p>
                <p className="text-muted-foreground text-xs mt-1">
                  {member.exp} experience
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
