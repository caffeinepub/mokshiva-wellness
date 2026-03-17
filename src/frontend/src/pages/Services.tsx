import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CheckCircle, Clock, Flower2, Users, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import BookingModal from "../components/BookingModal";
import { CLASS_SESSIONS } from "../data/mockData";
import type { ClassSession } from "../data/mockData";

const YOGA_BENEFITS = [
  "Improves flexibility and balance",
  "Builds functional strength",
  "Reduces stress and anxiety",
  "Improves sleep quality",
  "Enhances body awareness",
  "Supports weight management",
];

const ACU_BENEFITS = [
  "Relieves chronic pain",
  "Reduces stress hormones",
  "Improves sleep patterns",
  "Supports fertility naturally",
  "Boosts immune function",
  "Restores energetic balance",
];

export default function Services() {
  const [selectedSession, setSelectedSession] = useState<ClassSession | null>(
    null,
  );
  const yogaSessions = CLASS_SESSIONS.filter((c) => c.classType === "yoga");
  const acuSessions = CLASS_SESSIONS.filter(
    (c) => c.classType === "acupuncture",
  );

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
              Our Treatments
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">
              Heal. Move. Thrive.
            </h1>
            <p className="text-white/80 text-lg">
              Expert-led yoga and traditional acupuncture — designed for your
              specific wellbeing goals.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="container mx-auto">
          <Tabs defaultValue="yoga">
            <TabsList className="mx-auto flex w-fit mb-12 bg-muted rounded-full p-1">
              <TabsTrigger
                value="yoga"
                className="rounded-full px-8 data-[state=active]:bg-primary data-[state=active]:text-white"
                data-ocid="services.tab"
              >
                <Flower2 className="w-4 h-4 mr-2" /> Yoga
              </TabsTrigger>
              <TabsTrigger
                value="acupuncture"
                className="rounded-full px-8 data-[state=active]:bg-primary data-[state=active]:text-white"
                data-ocid="services.tab"
              >
                <Zap className="w-4 h-4 mr-2" /> Acupuncture
              </TabsTrigger>
            </TabsList>

            <TabsContent value="yoga">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
                  {yogaSessions.map((cls, i) => (
                    <motion.div
                      key={cls.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-card rounded-2xl p-5 border border-border shadow-card card-hover"
                      data-ocid={`services.item.${i + 1}`}
                    >
                      <h3 className="font-bold text-foreground mb-1">
                        {cls.title}
                      </h3>
                      <p className="text-secondary text-sm mb-3">
                        {cls.instructor}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {cls.duration} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {cls.spotsAvailable} spots
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm mb-4">
                        {cls.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary">
                          ₹{cls.price}/session
                        </span>
                        <Button
                          size="sm"
                          className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-4"
                          onClick={() => setSelectedSession(cls)}
                          data-ocid={`services.primary_button.${i + 1}`}
                        >
                          Book
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="bg-muted rounded-2xl p-6">
                  <h3 className="font-bold text-foreground text-lg mb-4">
                    Benefits of Yoga
                  </h3>
                  <ul className="space-y-3">
                    {YOGA_BENEFITS.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-3 text-sm text-muted-foreground"
                      >
                        <CheckCircle className="w-4 h-4 text-secondary shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="acupuncture">
              <div className="grid lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 grid sm:grid-cols-2 gap-4">
                  {acuSessions.map((cls, i) => (
                    <motion.div
                      key={cls.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="bg-card rounded-2xl p-5 border border-border shadow-card card-hover"
                      data-ocid={`services.item.${i + 1}`}
                    >
                      <h3 className="font-bold text-foreground mb-1">
                        {cls.title}
                      </h3>
                      <p className="text-secondary text-sm mb-3">
                        {cls.instructor}
                      </p>
                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {cls.duration} min
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3 h-3" />
                          {cls.spotsAvailable} spots
                        </span>
                      </div>
                      <p className="text-muted-foreground text-sm mb-4">
                        {cls.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-primary">
                          ₹{cls.price}/session
                        </span>
                        <Button
                          size="sm"
                          className="bg-secondary hover:bg-secondary/90 text-white rounded-full px-4"
                          onClick={() => setSelectedSession(cls)}
                          data-ocid={`services.primary_button.${i + 1}`}
                        >
                          Book
                        </Button>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="bg-muted rounded-2xl p-6">
                  <h3 className="font-bold text-foreground text-lg mb-4">
                    Benefits of Acupuncture
                  </h3>
                  <ul className="space-y-3">
                    {ACU_BENEFITS.map((b) => (
                      <li
                        key={b}
                        className="flex items-center gap-3 text-sm text-muted-foreground"
                      >
                        <CheckCircle className="w-4 h-4 text-secondary shrink-0" />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      <BookingModal
        session={selectedSession}
        open={!!selectedSession}
        onClose={() => setSelectedSession(null)}
      />
    </main>
  );
}
