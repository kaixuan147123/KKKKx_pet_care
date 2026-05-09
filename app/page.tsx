import {
  CalendarPlus,
  ClipboardList,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  PhoneCall,
  Sparkles
} from "lucide-react";
import Image from "next/image";
import { BookingForm } from "@/components/BookingForm";
import { ButtonLink } from "@/components/ButtonLink";
import { GalleryCarousel } from "@/components/GalleryCarousel";
import { Header } from "@/components/Header";
import { MapIllustration } from "@/components/MapIllustration";

const services = [
  {
    title: "基础洗护",
    text: "温和香波、深层冲洗、吹干梳顺、耳眼口基础清洁。",
    duration: "45-90 分钟",
    price: "¥68 起",
    image: "https://images.unsplash.com/photo-1581887936036-3f4f7f0b6679?auto=format&fit=crop&w=900&q=82",
    alt: "真实的狗狗洗澡护理照片"
  },
  {
    title: "美容造型",
    text: "圆脸、泰迪装、脚底毛、腹底毛与局部精修。",
    duration: "90-150 分钟",
    price: "¥168 起",
    image: "https://images.unsplash.com/photo-1719464454959-9cf304ef4774?auto=format&fit=crop&w=900&q=82",
    alt: "宠物美容师给狗狗修剪毛发"
  },
  {
    title: "养护 SPA",
    text: "毛发柔顺、护爪、去浮毛、敏感皮肤舒缓护理。",
    duration: "加 20 分钟",
    price: "¥49 起",
    image: "https://images.unsplash.com/photo-1611173622933-91942d394b04?auto=format&fit=crop&w=900&q=82",
    alt: "洗护后蓬松干净的狗狗"
  },
  {
    title: "安心接送",
    text: "3 公里内可预约接送，到店拍照确认，结束提醒接回。",
    duration: "提前预约",
    price: "¥15 起",
    image: "https://unsplash.com/photos/OkTj4pHmnqo/download?force=true",
    alt: "坐在车里的宠物接送照片"
  }
];

const prices = [
  {
    title: "轻盈洗护",
    price: "¥68+",
    text: "适合短毛、小型犬与日常洗澡，含耳眼口基础清洁。"
  },
  {
    title: "蓬松焕毛",
    price: "¥128+",
    text: "适合换毛季、双层毛、毛量大的狗狗，重点去浮毛。"
  },
  {
    title: "精致造型",
    price: "¥168+",
    text: "适合需要修型、圆脸、局部清爽和节日造型的宠物。"
  }
];

const process = [
  {
    title: "到店评估",
    text: "查看皮肤、耳朵、指甲、毛结和情绪状态，确认护理重点。"
  },
  {
    title: "温和清洁",
    text: "按毛发与皮肤状态选择香波，冲洗到无残留再进入烘干。"
  },
  {
    title: "低压烘护",
    text: "分段吹干、边梳边安抚，尽量降低噪音和等待压力。"
  },
  {
    title: "护理反馈",
    text: "结束后发送照片和护理记录，提醒日常梳毛与复洗周期。"
  }
];

function SectionHead({ title, text, light = false }: { title: string; text: string; light?: boolean }) {
  return (
    <div className="mb-9 max-w-2xl">
      <h2 className={`text-balance text-3xl font-black leading-tight md:text-5xl ${light ? "text-white" : "text-ink"}`}>{title}</h2>
      <p className={`mt-3 text-base md:text-lg ${light ? "text-white/72" : "text-muted"}`}>{text}</p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <section className="hero-bg relative flex min-h-[clamp(620px,88svh,820px)] items-center overflow-hidden pt-[72px]" aria-label="泡泡窝宠物洗护">
          <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] items-center gap-8 py-16 md:grid-cols-[minmax(0,1fr)_330px]">
            <div className="max-w-[720px]">
              <span className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-white/75 px-3.5 py-2 text-sm font-extrabold text-mint-dark shadow-[0_10px_24px_rgba(37,50,56,0.1)]">
                <Sparkles className="size-4" aria-hidden="true" />
                温和洗护 · 透明护理 · 当日可约
              </span>
              <h1 className="mt-5 max-w-[760px] text-balance text-5xl font-black leading-[0.98] text-ink md:text-7xl">泡泡窝宠物洗护</h1>
              <p className="mt-5 max-w-[640px] text-lg font-semibold text-ink/75 md:text-xl">
                给怕水、易敏、毛量大的小朋友准备的安心洗护店。洗澡、美容、护理、接送到家，一次预约安排妥帖。
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#booking" variant="primary">
                  <ClipboardList className="size-[18px]" aria-hidden="true" />
                  选套餐
                </ButtonLink>
                <ButtonLink href="tel:13800008888">
                  <Phone className="size-[18px]" aria-hidden="true" />
                  138 0000 8888
                </ButtonLink>
              </div>
              <div className="mt-9 grid max-w-[620px] grid-cols-1 gap-3 sm:grid-cols-3" aria-label="门店亮点">
                {[
                  ["1v1", "单宠护理不混洗"],
                  ["36℃", "恒温水洗与烘干"],
                  ["18:00", "下班前可顺路接回"]
                ].map(([value, label]) => (
                  <div key={value} className="rounded-lg border border-ink/10 bg-white/72 p-4 shadow-[0_12px_30px_rgba(37,50,56,0.1)] backdrop-blur">
                    <strong className="block text-3xl font-black text-ink">{value}</strong>
                    <span className="mt-1 block text-sm font-bold text-muted">{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <aside className="rounded-lg border border-ink/10 bg-paper/90 p-6 shadow-soft backdrop-blur" aria-label="今日可预约">
              <strong className="block text-2xl font-black">今日余位 6 个</strong>
              <p className="mt-3 text-muted">小型犬最快 45 分钟，大型犬建议预留 2 小时。新客基础洗护减 20 元。</p>
            </aside>
          </div>
        </section>

        <section id="services" className="py-20 md:py-24">
          <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
            <SectionHead title="从洗净到造型，按宠物状态定制护理。" text="洗前评估皮肤和毛结，洗后反馈耳道、指甲、泪痕与掉毛情况。" />
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {services.map((service) => (
                <article key={service.title} className="flex min-h-full flex-col overflow-hidden rounded-lg border border-[var(--line)] bg-white shadow-soft">
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <Image src={service.image} alt={service.alt} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition duration-500 hover:scale-105" />
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-2xl font-black">{service.title}</h3>
                    <p className="mt-2 flex-1 text-muted">{service.text}</p>
                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--line)] pt-4 text-sm font-extrabold text-ink/80">
                      <span>{service.duration}</span>
                      <span className="rounded-full bg-sun/55 px-3 py-1">{service.price}</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-ink py-20 text-white md:py-24" id="pricing">
          <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
            <SectionHead title="常用套餐清楚标价，预约前先看到预估价。" text="最终价格会按体型、毛结、攻击性、特殊护理时长微调。" light />
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1.1fr)]">
              <div className="grid gap-4" aria-label="套餐价格">
                {prices.map((item) => (
                  <article key={item.title} className="rounded-lg border border-white/14 bg-white/8 p-5 backdrop-blur">
                    <header className="flex items-start justify-between gap-4">
                      <h3 className="text-2xl font-black">{item.title}</h3>
                      <strong className="text-3xl font-black text-sun">{item.price}</strong>
                    </header>
                    <p className="mt-3 text-white/72">{item.text}</p>
                  </article>
                ))}
              </div>

              <aside className="rounded-lg border border-white/18 bg-paper p-5 text-ink shadow-soft md:p-6" id="booking" aria-label="在线预约">
                <div className="mb-5">
                  <h3 className="text-3xl font-black">预约护理</h3>
                  <p className="mt-1 text-muted">填写后会显示本次预估价。</p>
                </div>
                <BookingForm />
              </aside>
            </div>
          </div>
        </section>

        <section className="bg-soft py-20 md:py-24" id="process">
          <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
            <SectionHead title="每一步都让主人看得明白。" text="护理前沟通、护理中记录、护理后反馈，不让小朋友带着不舒服回家。" />
            <div className="grid gap-4 md:grid-cols-4">
              {process.map((item, index) => (
                <article key={item.title} className="rounded-lg border border-[var(--line)] bg-paper p-5 shadow-[0_10px_24px_rgba(37,50,56,0.08)]">
                  <span className="grid size-10 place-items-center rounded-lg bg-mint font-black text-ink">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mt-4 text-xl font-black">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted">{item.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="gallery" className="py-20 md:py-24">
          <div className="mx-auto w-[min(1180px,calc(100%-32px))]">
            <SectionHead title="干净、松软、开心回家。" text="门店设置独立等候区与透明洗护台，小型犬、猫咪、老年宠都可预约安静时段。" />
            <GalleryCarousel />
          </div>
        </section>

        <section className="bg-soft py-20 md:py-24" id="contact">
          <div className="mx-auto grid w-[min(1180px,calc(100%-32px))] gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <div className="rounded-lg border border-[var(--line)] bg-paper p-6 shadow-soft md:p-8">
              <span className="inline-flex items-center gap-2 rounded-full bg-mint/25 px-3.5 py-2 text-sm font-extrabold text-mint-dark">
                <MapPin className="size-4" aria-hidden="true" />
                陕西北路店
              </span>
              <h2 className="mt-4 text-balance text-3xl font-black leading-tight md:text-5xl">在陕西北路 1620 号等小朋友来洗香香。</h2>
              <ul className="mt-6 space-y-4 text-muted">
                <li className="flex gap-3">
                  <Clock className="mt-1 size-5 shrink-0 text-mint-dark" aria-hidden="true" />
                  <span>营业时间：周一至周日 10:00-20:00</span>
                </li>
                <li className="flex gap-3">
                  <Navigation className="mt-1 size-5 shrink-0 text-mint-dark" aria-hidden="true" />
                  <span>地址：上海市普陀区宜川路街道陕西北路 1620 号</span>
                </li>
                <li className="flex gap-3">
                  <MessageCircle className="mt-1 size-5 shrink-0 text-mint-dark" aria-hidden="true" />
                  <span>微信：BubblePet88，预约前可先发宠物照片评估。</span>
                </li>
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="#booking" variant="primary">
                  <CalendarPlus className="size-[18px]" aria-hidden="true" />
                  预约到店
                </ButtonLink>
                <ButtonLink href="tel:13800008888">
                  <PhoneCall className="size-[18px]" aria-hidden="true" />
                  电话咨询
                </ButtonLink>
              </div>
            </div>
            <div className="overflow-hidden rounded-lg border border-[var(--line)] bg-white shadow-soft" aria-label="门店位置示意图">
              <MapIllustration />
              <div className="border-t border-[var(--line)] bg-paper p-5">
                <strong className="block text-xl font-black">泡泡窝宠物洗护</strong>
                <span className="mt-1 block text-muted">上海市普陀区宜川路街道陕西北路 1620 号，按地图标记到店。</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] bg-paper">
        <div className="mx-auto flex w-[min(1180px,calc(100%-32px))] flex-col gap-2 py-7 text-sm font-bold text-muted sm:flex-row sm:items-center sm:justify-between">
          <span>© 2026 泡泡窝宠物洗护</span>
          <span>单宠单洗 · 工具消毒 · 护理记录可追溯</span>
        </div>
      </footer>
    </>
  );
}
