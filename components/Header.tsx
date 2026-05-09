"use client";

import { CalendarCheck, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { href: "#services", label: "服务" },
  { href: "#pricing", label: "套餐" },
  { href: "#process", label: "流程" },
  { href: "#gallery", label: "环境" },
  { href: "#contact", label: "到店" }
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-white/40 bg-paper/85 backdrop-blur-xl">
      <nav
        className="mx-auto flex min-h-[72px] w-[min(1180px,calc(100%-32px))] items-center justify-between gap-5"
        aria-label="主导航"
      >
        <a className="inline-flex items-center gap-2.5 whitespace-nowrap font-black" href="#top" aria-label="泡泡窝宠物洗护首页">
          <span className="grid size-10 place-items-center rounded-lg border-2 border-ink bg-mint text-[22px] shadow-[4px_4px_0_rgba(37,50,56,0.9)]">
            泡
          </span>
          <span>泡泡窝宠物洗护</span>
        </a>

        <div
          id="navLinks"
          className={`${open ? "flex" : "hidden"} fixed inset-x-4 top-20 z-40 flex-col gap-1 rounded-lg border border-[var(--line)] bg-paper p-3 shadow-soft md:static md:flex md:flex-row md:items-center md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="rounded-full px-3.5 py-2 text-[15px] text-ink/85 transition hover:bg-mint/30 hover:text-mint-dark focus:bg-mint/30 focus:text-mint-dark focus:outline-none"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="inline-flex items-center gap-2.5">
          <a
            className="hidden min-h-11 items-center justify-center gap-2 rounded-full bg-coral px-4 font-extrabold text-white shadow-button transition hover:-translate-y-0.5 hover:bg-coral-dark hover:shadow-[0_16px_28px_rgba(255,123,114,0.3)] focus:outline-none focus:ring-4 focus:ring-coral/25 sm:inline-flex"
            href="#booking"
          >
            <CalendarCheck className="size-[18px]" aria-hidden="true" />
            立即预约
          </a>
          <button
            className="grid size-[42px] place-items-center rounded-lg border border-[var(--line)] bg-white/75 text-ink md:hidden"
            type="button"
            aria-label={open ? "关闭菜单" : "打开菜单"}
            aria-expanded={open}
            aria-controls="navLinks"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
