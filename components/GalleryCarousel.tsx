"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  {
    src: "/assets/interior-reception-lounge.jpg",
    alt: "中国高端宠物洗护店的前台等候区环境",
    title: "前台等候区",
    text: "到店先做毛发和皮肤状态沟通，家长可以在明亮等候区看见护理动线。"
  },
  {
    src: "/assets/interior-wash-spa.jpg",
    alt: "中国高端宠物洗护店的透明洗护区环境",
    title: "透明洗护区",
    text: "单宠单洗，工具分区消毒，怕水的小朋友会用更慢的节奏适应。"
  },
  {
    src: "/assets/interior-grooming-studio.jpg",
    alt: "中国高端宠物洗护店的美容造型区环境",
    title: "美容造型区",
    text: "修剪前确认造型偏好，毛量、脸型和生活习惯都会一起考虑。"
  }
];

export function GalleryCarousel() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [paused]);

  const show = (index: number) => {
    setActive((index + slides.length) % slides.length);
  };

  return (
    <div
      className="relative overflow-hidden rounded-lg border border-[var(--line)] bg-white shadow-soft"
      aria-label="店内环境轮播"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="flex transition-transform duration-500 ease-out" style={{ transform: `translateX(-${active * 100}%)` }}>
        {slides.map((slide, index) => (
          <figure key={slide.src} className="relative min-w-full" aria-hidden={index !== active}>
            <div className="relative h-[360px] overflow-hidden sm:h-[460px]">
              <Image src={slide.src} alt={slide.alt} fill sizes="(max-width: 768px) 100vw, 1180px" className="object-cover" priority={index === 0} />
            </div>
            <figcaption className="absolute inset-x-4 bottom-4 rounded-lg bg-paper/92 p-4 shadow-soft backdrop-blur md:inset-x-6 md:bottom-6">
              <strong className="block text-xl font-black">{slide.title}</strong>
              <span className="mt-1 block text-sm font-semibold text-muted md:text-base">{slide.text}</span>
            </figcaption>
          </figure>
        ))}
      </div>

      <button
        className="absolute left-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-soft transition hover:bg-mint"
        type="button"
        aria-label="上一张店内环境"
        onClick={() => show(active - 1)}
      >
        <ChevronLeft className="size-5" aria-hidden="true" />
      </button>
      <button
        className="absolute right-3 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-ink shadow-soft transition hover:bg-mint"
        type="button"
        aria-label="下一张店内环境"
        onClick={() => show(active + 1)}
      >
        <ChevronRight className="size-5" aria-hidden="true" />
      </button>
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2" aria-label="切换店内环境图片">
        {slides.map((slide, index) => (
          <button
            key={slide.title}
            className={`size-2.5 rounded-full transition ${active === index ? "w-7 bg-coral" : "bg-white/85"}`}
            type="button"
            aria-label={`查看${slide.title}`}
            aria-current={active === index}
            onClick={() => show(index)}
          />
        ))}
      </div>
    </div>
  );
}
