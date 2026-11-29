import { Logo } from "./logo";
import Link from "next/link";
import { cn } from "@/lib/utils";

export function PageShell({
  children,
  title,
  description,
  className,
}: {
  children: React.ReactNode;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#07101f] via-[#07101f]/95 to-[#07101f]/80 text-white font-sans backdrop-blur-lg">
      <div className="absolute inset-0 bg-[url('/public/window.svg')] bg-[size:100px_100px] opacity-[0.02]" />
      <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-indigo-500/10 opacity-10 pointer-events-none" />
      <div className="container px-6 pb-12">
        <header className="py-8">
          <div className="flex items-center justify-between">
            <Link href="/" className="hover:opacity-80 transition-opacity">
              <Logo />
            </Link>
            <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/65">Prototype preview</span>
          </div>
        </header>

        <div className={cn("max-w-xl mx-auto", className)}>
          <div className="mb-8 text-center">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent mb-3">
              {title}
            </h1>
            {description && (
              <p className="text-white/70 mx-auto text-lg leading-relaxed max-w-2xl">
                {description}
              </p>
            )}
          </div>

          {children}

          <div className="mt-8 text-center text-sm text-white/60">
            <Link href="/about" className="underline decoration-white/25 underline-offset-4 hover:text-white">About this prototype</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
