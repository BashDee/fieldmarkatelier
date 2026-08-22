import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin } from "lucide-react";
import { site } from "@/lib/site-data";

export function SocialRail() {
  return (
    <div className="fixed top-1/2 left-6 z-40 hidden -translate-y-1/2 flex-col gap-5 xl:flex">
      <a
        href={site.facebook}
        aria-label="Facebook"
        target="_blank"
        rel="noreferrer"
        className="flex size-9 items-center justify-center text-signal transition-[color,transform] duration-150 hover:scale-110 hover:text-ember"
      >
        <Facebook className="size-4" />
      </a>
      <Link
        to="/contact"
        aria-label="Instagram"
        className="flex size-9 items-center justify-center text-signal transition-[color,transform] duration-150 hover:scale-110 hover:text-ember"
      >
        <Instagram className="size-4" />
      </Link>
      <Link
        to="/contact"
        aria-label="LinkedIn"
        className="flex size-9 items-center justify-center text-signal transition-[color,transform] duration-150 hover:scale-110 hover:text-ember"
      >
        <Linkedin className="size-4" />
      </Link>
    </div>
  );
}
