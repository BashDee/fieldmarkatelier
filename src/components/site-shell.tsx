import type { ReactNode } from "react";
import { BookingProvider } from "@/components/booking-context";
import { BookingDialog } from "@/components/booking-dialog";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { SocialRail } from "@/components/social-rail";
import { ThemeProvider } from "@/components/theme-provider";

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <BookingProvider>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <SocialRail />
        <div id="main">{children}</div>
        <Footer />
        <BookingDialog />
      </BookingProvider>
    </ThemeProvider>
  );
}
