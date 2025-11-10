import Link from "next/link";
import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-4 text-white no-underline",
        className,
      )}
    >
      <div className="relative flex h-12 w-12 items-center justify-center">
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/40 via-transparent to-rose-500/40 blur-lg transition group-hover:scale-110" />
        <div className="relative flex h-12 w-12 items-center justify-center rounded-3xl bg-gradient-to-br from-blue-500 via-violet-500 to-rose-500 p-[2px] shadow-lg shadow-blue-500/40 transition group-hover:shadow-xl">
          <div className="flex h-full w-full items-center justify-center rounded-[0.9rem] bg-slate-950">
            <span className="bg-gradient-to-r from-blue-200 via-rose-100 to-amber-100 bg-clip-text text-sm font-semibold uppercase tracking-[0.35em] text-transparent">
              CA
            </span>
          </div>
        </div>
      </div>
      <div className="flex flex-col leading-tight">
        <span className="text-xs uppercase tracking-[0.6em] text-white/50">
          Content
        </span>
        <span className="text-lg font-semibold tracking-tight text-white">
          Agent Studio
        </span>
      </div>
    </Link>
  );
}

export default Logo;

