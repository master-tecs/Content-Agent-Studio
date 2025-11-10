"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";

const navItems = [
  { label: "Platform", href: "/about" },
  { label: "Pricing", href: "/pricing" },
  { label: "Case Studies", href: "/case-studies" },
];

const appNavItems = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "History", href: "/video-history" },
  { label: "Manage Plan", href: "/manage-plan" },
];

function Header() {
  const pathname = usePathname();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const linkClasses = (href: string) =>
    [
      "px-4 py-2 text-sm font-medium transition rounded-full",
      pathname === href
        ? "bg-white/15 text-white"
        : "text-white/70 hover:text-white hover:bg-white/10",
    ].join(" ");

  return (
    <header className="sticky top-0 z-50 bg-slate-950/80 backdrop-blur-xl">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent" />
      <div className="container mx-auto flex h-20 max-w-6xl items-center justify-between px-4">
        <Logo />

        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className={linkClasses(item.href)}>
              {item.label}
            </Link>
          ))}
          <SignedIn>
            {appNavItems.map((item) => (
              <Link key={item.href} href={item.href} className={linkClasses(item.href)}>
                {item.label}
              </Link>
            ))}
          </SignedIn>
        </nav>

        <div className="flex items-center gap-3">
          <SignedOut>
            <div className="hidden items-center gap-2 lg:flex">
              <Link
                href="/pricing"
                className="rounded-full border border-white/10 px-4 py-2 text-sm font-semibold text-white/75 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
              >
                See plans
              </Link>
              <SignInButton mode="modal">
                <Button className="rounded-full bg-gradient-to-r from-blue-500 to-rose-500 px-5 text-sm font-semibold text-white shadow-lg shadow-blue-500/40 transition hover:-translate-y-0.5 hover:from-blue-500/90 hover:to-rose-500/90 hover:shadow-xl">
                  Try the agent
                </Button>
              </SignInButton>
            </div>
          </SignedOut>

          <SignedIn>
            <div className="hidden items-center justify-center rounded-full border border-white/10 bg-white/5 p-2 text-white/80 lg:flex">
              <UserButton />
            </div>
          </SignedIn>

          <button
            type="button"
            aria-label="Toggle navigation menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/80 transition hover:border-white/20 hover:text-white lg:hidden"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      {isMenuOpen && (
        <div className="lg:hidden">
          <div className="container mx-auto max-w-6xl px-4 pb-8">
            <div className="rounded-3xl border border-white/10 bg-slate-900/95 p-6 shadow-2xl shadow-blue-500/10 backdrop-blur">
              <nav className="space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={`mobile-${item.href}`}
                    href={item.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={[
                      "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition",
                      pathname === item.href
                        ? "bg-white/10 text-white"
                        : "text-white/70 hover:bg-white/5 hover:text-white",
                    ].join(" ")}
                  >
                    <span>{item.label}</span>
                    <span className="text-xs uppercase tracking-wide text-white/50">
                      Explore
                    </span>
                  </Link>
                ))}
                <SignedIn>
                  {appNavItems.map((item) => (
                    <Link
                      key={`mobile-app-${item.href}`}
                      href={item.href}
                      onClick={() => setIsMenuOpen(false)}
                      className={[
                        "flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition",
                        pathname === item.href
                          ? "bg-white/10 text-white"
                          : "text-white/70 hover:bg-white/5 hover:text-white",
                      ].join(" ")}
                    >
                      <span>{item.label}</span>
                      <span className="text-xs uppercase tracking-wide text-white/50">
                        Open
                      </span>
                    </Link>
                  ))}
                </SignedIn>
              </nav>

              <div className="mt-6 space-y-3">
                <SignedOut>
                  <SignInButton mode="modal">
                    <Button className="w-full rounded-2xl bg-gradient-to-r from-blue-500 to-rose-500 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:from-blue-500/90 hover:to-rose-500/90">
                      Try the agent
                    </Button>
                  </SignInButton>
                  <Link
                    href="/pricing"
                    onClick={() => setIsMenuOpen(false)}
                    className="block rounded-2xl border border-white/10 bg-white/5 py-3 text-center text-sm font-semibold text-white/80 transition hover:border-white/20 hover:text-white"
                  >
                    View pricing
                  </Link>
                </SignedOut>
                <SignedIn>
                  <div className="flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 py-3 text-white/80">
                    <UserButton />
                  </div>
                </SignedIn>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

export default Header;