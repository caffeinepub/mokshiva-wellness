import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { ClassSession } from "../data/mockData";
import { useCreateBooking } from "../hooks/useQueries";

interface Props {
  session: ClassSession | null;
  open: boolean;
  onClose: () => void;
}

export default function BookingModal({ session, open, onClose }: Props) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [success, setSuccess] = useState(false);
  const { mutateAsync, isPending } = useCreateBooking();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!session) return;
    try {
      await mutateAsync({
        id: `bk-${Date.now()}`,
        classId: session.id,
        userName: name,
        userEmail: email,
        userId: email,
        status: "pending" as any,
      });
      setSuccess(true);
      toast.success("Booking confirmed! We'll send you a reminder.");
      setTimeout(() => {
        setSuccess(false);
        setName("");
        setEmail("");
        setPhone("");
        onClose();
      }, 2000);
    } catch {
      toast.error("Failed to book. Please try again.");
    }
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md" data-ocid="booking.dialog">
        <DialogHeader>
          <DialogTitle className="text-primary font-bold">
            Book: {session?.title}
          </DialogTitle>
        </DialogHeader>

        {success ? (
          <div className="py-8 text-center" data-ocid="booking.success_state">
            <CheckCircle className="w-14 h-14 text-secondary mx-auto mb-3" />
            <p className="font-semibold text-foreground">You're booked!</p>
            <p className="text-muted-foreground text-sm mt-1">
              Confirmation sent to {email}
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div>
              <Label htmlFor="bk-name" className="text-foreground font-medium">
                Full Name
              </Label>
              <Input
                id="bk-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                required
                className="mt-1"
                data-ocid="booking.input"
              />
            </div>
            <div>
              <Label htmlFor="bk-email" className="text-foreground font-medium">
                Email
              </Label>
              <Input
                id="bk-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                className="mt-1"
                data-ocid="booking.input"
              />
            </div>
            <div>
              <Label htmlFor="bk-phone" className="text-foreground font-medium">
                Phone
              </Label>
              <Input
                id="bk-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98765 43210"
                className="mt-1"
                data-ocid="booking.input"
              />
            </div>
            {session && (
              <div className="bg-muted rounded-lg p-3 text-sm">
                <p className="font-medium text-foreground">{session.title}</p>
                <p className="text-muted-foreground">
                  {session.dayOfWeek} · {session.time} · {session.duration} min
                </p>
                <p className="font-semibold text-primary mt-1">
                  ₹{session.price.toLocaleString()}
                </p>
              </div>
            )}
            <div className="flex gap-3 pt-2">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="flex-1"
                data-ocid="booking.cancel_button"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isPending}
                className="flex-1 bg-secondary hover:bg-secondary/90 text-white font-semibold"
                data-ocid="booking.submit_button"
              >
                {isPending ? (
                  <Loader2 className="w-4 h-4 animate-spin mr-2" />
                ) : null}
                Confirm Booking
              </Button>
            </div>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
