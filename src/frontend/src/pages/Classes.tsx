import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, IndianRupee, Users } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import BookingModal from "../components/BookingModal";
import { CLASS_SESSIONS, SCHEDULE } from "../data/mockData";
import type { ClassSession } from "../data/mockData";

const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function Classes() {
  const [selectedSession, setSelectedSession] = useState<ClassSession | null>(
    null,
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
              Schedule
            </Badge>
            <h1 className="text-4xl lg:text-5xl font-extrabold mb-4">
              Class Schedule
            </h1>
            <p className="text-white/80 text-lg">
              Find the perfect class for your routine. Book instantly, practice
              regularly.
            </p>
          </motion.div>
        </div>
      </section>

      {/* All Sessions Grid */}
      <section className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold text-primary mb-8 text-center">
            All Classes & Treatments
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CLASS_SESSIONS.map((cls, i) => (
              <motion.div
                key={cls.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-2xl p-5 border border-border shadow-card card-hover"
                data-ocid={`classes.item.${i + 1}`}
              >
                <div className="flex justify-between items-start mb-3">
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
                  <span className="text-xs text-muted-foreground">
                    {cls.spotsAvailable} spots left
                  </span>
                </div>
                <h3 className="font-bold text-foreground text-lg mb-1">
                  {cls.title}
                </h3>
                <p className="text-secondary text-sm font-medium mb-2">
                  {cls.instructor}
                </p>
                <p className="text-muted-foreground text-sm mb-4">
                  {cls.description}
                </p>
                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {cls.time}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users className="w-3 h-3" />
                    {cls.duration} min
                  </span>
                  <span className="flex items-center gap-1">
                    <IndianRupee className="w-3 h-3" />
                    {cls.price}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mb-4">
                  📅 {cls.dayOfWeek}
                </p>
                <Button
                  className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold rounded-full"
                  onClick={() => setSelectedSession(cls)}
                  data-ocid={`classes.primary_button.${i + 1}`}
                >
                  Book Session
                </Button>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Weekly Schedule Table */}
      <section className="py-16 px-4 bg-muted">
        <div className="container mx-auto">
          <h2 className="text-2xl font-bold text-primary mb-8 text-center">
            Weekly Overview
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] bg-card rounded-2xl overflow-hidden shadow-card border border-border">
              <thead>
                <tr className="bg-primary text-white">
                  {DAYS.map((day) => (
                    <th
                      key={day}
                      className="py-4 px-3 text-center text-sm font-semibold"
                    >
                      {day.slice(0, 3)}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  {DAYS.map((day) => (
                    <td
                      key={day}
                      className="py-3 px-2 align-top border-r border-border last:border-r-0"
                    >
                      {SCHEDULE[day]?.length === 0 ? (
                        <p className="text-center text-muted-foreground text-xs py-4">
                          Rest
                        </p>
                      ) : (
                        <div className="space-y-2">
                          {(SCHEDULE[day] ?? []).map((cls) => (
                            <button
                              type="button"
                              key={cls.id}
                              className="w-full bg-muted rounded-lg p-2 text-center cursor-pointer hover:bg-primary/5 transition-colors"
                              onClick={() => setSelectedSession(cls)}
                            >
                              <p className="text-xs font-semibold text-foreground leading-tight">
                                {cls.title}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {cls.time}
                              </p>
                              <span className="mt-1 inline-block text-xs bg-accent text-accent-foreground rounded-full px-2 py-0.5 font-medium">
                                Book
                              </span>
                            </button>
                          ))}
                        </div>
                      )}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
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
