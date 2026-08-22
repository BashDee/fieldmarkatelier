import { useState, type FormEvent } from "react";
import { Check } from "lucide-react";
import { services, site } from "@/lib/site-data";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useBooking } from "@/components/booking-context";

const STORAGE_KEY = "fieldmark-bookings";

type Booking = {
  id: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  notes: string;
  createdAt: string;
};

function saveBooking(booking: Booking) {
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]") as Booking[];
    localStorage.setItem(STORAGE_KEY, JSON.stringify([booking, ...existing].slice(0, 40)));
  } catch {
    /* ignore quota */
  }
}

export function BookingDialog() {
  const { open, setOpen } = useBooking();
  const [submitted, setSubmitted] = useState<string | null>(null);

  function handleOpenChange(next: boolean) {
    setOpen(next);
    if (!next) setTimeout(() => setSubmitted(null), 200);
  }

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const id = `FM-${Date.now().toString(36).toUpperCase()}`;
    const booking: Booking = {
      id,
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      service: String(data.get("service") ?? "").trim(),
      date: String(data.get("date") ?? "").trim(),
      notes: String(data.get("notes") ?? "").trim(),
      createdAt: new Date().toISOString(),
    };
    if (!booking.name || !booking.email || !booking.phone) return;
    saveBooking(booking);
    setSubmitted(id);
    form.reset();
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent>
        {submitted ? (
          <div className="py-4">
            <div className="mb-5 flex size-12 items-center justify-center rounded-full border border-signal text-signal">
              <Check className="size-5" strokeWidth={2} />
            </div>
            <DialogTitle>Appointment noted</DialogTitle>
            <DialogDescription>
              We have your request. A principal will confirm the slot by email. Keep the
              reference below.
            </DialogDescription>
            <p className="mono-label mt-6 text-signal">{submitted}</p>
            <Button className="mt-8" type="button" onClick={() => handleOpenChange(false)}>
              Close
            </Button>
          </div>
        ) : (
          <>
            <p className="mono-label text-ember">Book</p>
            <DialogTitle className="mt-2">An hour with the atelier</DialogTitle>
            <DialogDescription>
              Tell us the plot and the problem. We will come back with a time — usually
              within one working day. {site.address}.
            </DialogDescription>
            <form className="mt-6 flex flex-col gap-4" onSubmit={onSubmit}>
              <div>
                <Label htmlFor="bk-name">Full name</Label>
                <Input id="bk-name" name="name" required autoComplete="name" />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="bk-email">Email</Label>
                  <Input id="bk-email" name="email" type="email" required autoComplete="email" />
                </div>
                <div>
                  <Label htmlFor="bk-phone">Phone</Label>
                  <Input id="bk-phone" name="phone" type="tel" required autoComplete="tel" />
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="bk-service">Interest</Label>
                  <select
                    id="bk-service"
                    name="service"
                    defaultValue={services[0].title}
                    className="h-11 w-full rounded-e1 border border-parchment/15 bg-obsidian/50 px-3 text-sm text-parchment"
                  >
                    {services.map((s) => (
                      <option key={s.slug} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <Label htmlFor="bk-date">Preferred date</Label>
                  <Input id="bk-date" name="date" type="date" />
                </div>
              </div>
              <div>
                <Label htmlFor="bk-notes">The plot, briefly</Label>
                <Textarea
                  id="bk-notes"
                  name="notes"
                  rows={4}
                  placeholder="District, size, and what you want the building to do."
                />
              </div>
              <Button type="submit" className="mt-2 self-start">
                Request appointment
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
