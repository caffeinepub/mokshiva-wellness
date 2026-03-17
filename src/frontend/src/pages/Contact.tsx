import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Clock, Loader2, Mail, MapPin, Phone } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { useSubmitContact } from "../hooks/useQueries";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const { mutateAsync, isPending } = useSubmitContact();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await mutateAsync({
        id: `msg-${Date.now()}`,
        name: form.name,
        email: form.email,
        subject: form.subject,
        message: form.message,
      });
      toast.success("Message sent! We'll get back to you within 24 hours.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch {
      toast.error("Failed to send. Please try again or call us directly.");
    }
  };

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
              Get In Touch
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">
              Contact Us
            </h1>
            <p className="text-white/80 text-lg">
              We'd love to hear from you. Visit our studio or drop us a message.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-primary mb-8">Find Us</h2>
              <div className="space-y-6">
                {[
                  {
                    icon: MapPin,
                    label: "Address",
                    text: "42 Jubilee Hills, Hyderabad\nTelangana 500033",
                  },
                  { icon: Phone, label: "Phone", text: "+91 98765 43210" },
                  {
                    icon: Mail,
                    label: "Email",
                    text: "hello@mokshivawellness.in",
                  },
                  {
                    icon: Clock,
                    label: "Hours",
                    text: "Mon – Sat: 6:00 AM – 8:00 PM\nSunday: 7:00 AM – 12:00 PM",
                  },
                ].map(({ icon: Icon, label, text }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-secondary" />
                    </div>
                    <div>
                      <p className="font-semibold text-foreground text-sm mb-1">
                        {label}
                      </p>
                      <p className="text-muted-foreground text-sm whitespace-pre-line">
                        {text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Map placeholder */}
              <div className="mt-8 rounded-2xl overflow-hidden bg-muted border border-border h-56 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-10 h-10 text-secondary mx-auto mb-2" />
                  <p className="text-muted-foreground text-sm font-medium">
                    42 Jubilee Hills, Hyderabad
                  </p>
                  <a
                    href="https://maps.google.com/?q=Jubilee+Hills+Hyderabad"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-secondary text-sm font-semibold hover:underline mt-1 inline-block"
                  >
                    Open in Google Maps ↗
                  </a>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl font-bold text-primary mb-8">
                Send a Message
              </h2>
              <form
                onSubmit={handleSubmit}
                className="bg-card rounded-2xl p-8 border border-border shadow-card space-y-5"
                data-ocid="contact.panel"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label
                      htmlFor="name"
                      className="text-foreground font-medium"
                    >
                      Name
                    </Label>
                    <Input
                      id="name"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      required
                      className="mt-1"
                      data-ocid="contact.input"
                    />
                  </div>
                  <div>
                    <Label
                      htmlFor="email"
                      className="text-foreground font-medium"
                    >
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      required
                      className="mt-1"
                      data-ocid="contact.input"
                    />
                  </div>
                </div>
                <div>
                  <Label
                    htmlFor="subject"
                    className="text-foreground font-medium"
                  >
                    Subject
                  </Label>
                  <Input
                    id="subject"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="How can we help?"
                    className="mt-1"
                    data-ocid="contact.input"
                  />
                </div>
                <div>
                  <Label
                    htmlFor="message"
                    className="text-foreground font-medium"
                  >
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us more..."
                    rows={5}
                    required
                    className="mt-1 resize-none"
                    data-ocid="contact.textarea"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isPending}
                  className="w-full bg-secondary hover:bg-secondary/90 text-white font-semibold rounded-full"
                  size="lg"
                  data-ocid="contact.submit_button"
                >
                  {isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                  ) : null}
                  Send Message
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
