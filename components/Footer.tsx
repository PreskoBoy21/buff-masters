import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark py-14">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 text-center sm:px-6 md:flex-row md:items-start md:justify-between md:text-left">
        <div>
          <Logo />
          <p className="mt-3 font-body text-sm text-[#F5F5F5]/55">
            AI Fitness Coaching
          </p>
        </div>
        <nav className="flex flex-wrap items-center justify-center gap-6 font-body text-sm text-[#F5F5F5]/70 md:justify-end">
          <a href="#" className="transition-colors hover:text-lime">
            Privacy
          </a>
          <a href="#" className="transition-colors hover:text-lime">
            Terms
          </a>
          <a href="#" className="transition-colors hover:text-lime">
            Contact
          </a>
        </nav>
      </div>
      <p className="mt-10 text-center font-body text-xs text-[#F5F5F5]/40">
        © {new Date().getFullYear()} BuffMasters. All rights reserved.
      </p>
    </footer>
  );
}
