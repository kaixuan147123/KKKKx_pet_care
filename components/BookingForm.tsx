"use client";

import { Send } from "lucide-react";
import { FormEvent, useMemo, useState } from "react";
import type { AddonType, PetSize, PetType, ServiceType } from "./types";

const bases: Record<ServiceType, Record<PetSize, number>> = {
  wash: { small: 68, medium: 98, large: 138, giant: 198 },
  shed: { small: 128, medium: 168, large: 228, giant: 298 },
  style: { small: 168, medium: 228, large: 298, giant: 388 }
};

const addonPrice: Record<AddonType, number> = {
  teeth: 39,
  paw: 29,
  pickup: 15,
  knot: 50
};

const addons: Array<{ value: AddonType; label: string }> = [
  { value: "teeth", label: "牙齿清洁" },
  { value: "paw", label: "护爪修护" },
  { value: "pickup", label: "3 公里接送" },
  { value: "knot", label: "毛结处理" }
];

const todayValue = () => {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

export function BookingForm() {
  const [petType, setPetType] = useState<PetType>("dog");
  const [size, setSize] = useState<PetSize>("small");
  const [service, setService] = useState<ServiceType>("wash");
  const [selectedAddons, setSelectedAddons] = useState<AddonType[]>([]);
  const [date, setDate] = useState(todayValue);
  const [toastVisible, setToastVisible] = useState(false);
  const minDate = useMemo(() => todayValue(), []);

  const estimate = useMemo(() => {
    const base = bases[service][size];
    const petExtra = petType === "cat" ? 30 : 0;
    const addonTotal = selectedAddons.reduce((sum, addon) => sum + addonPrice[addon], 0);
    return base + petExtra + addonTotal;
  }, [petType, selectedAddons, service, size]);

  const toggleAddon = (addon: AddonType) => {
    setSelectedAddons((current) =>
      current.includes(addon) ? current.filter((item) => item !== addon) : [...current, addon]
    );
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setToastVisible(true);
    window.setTimeout(() => setToastVisible(false), 3200);
    setPetType("dog");
    setSize("small");
    setService("wash");
    setSelectedAddons([]);
    setDate(minDate);
    event.currentTarget.reset();
  };

  return (
    <>
      <form className="space-y-5" onSubmit={submit}>
        <div>
          <span className="mb-2 block text-sm font-extrabold text-ink/80">宠物类型</span>
          <div className="grid grid-cols-2 gap-2 rounded-lg bg-soft p-1" role="group" aria-label="宠物类型">
            {(["dog", "cat"] as PetType[]).map((type) => (
              <button
                key={type}
                className={`min-h-11 rounded-md px-3 font-extrabold transition ${
                  petType === type ? "bg-ink text-white shadow-[0_8px_18px_rgba(37,50,56,0.2)]" : "bg-white text-ink"
                }`}
                type="button"
                onClick={() => setPetType(type)}
              >
                {type === "dog" ? "狗狗" : "猫咪"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-extrabold text-ink/80">体型</span>
            <select className="control" value={size} onChange={(event) => setSize(event.target.value as PetSize)}>
              <option value="small">小型 / 10kg 内</option>
              <option value="medium">中型 / 10-20kg</option>
              <option value="large">大型 / 20-35kg</option>
              <option value="giant">巨型 / 35kg 以上</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-extrabold text-ink/80">服务</span>
            <select className="control" value={service} onChange={(event) => setService(event.target.value as ServiceType)}>
              <option value="wash">基础洗护</option>
              <option value="shed">深层去浮毛</option>
              <option value="style">美容造型</option>
            </select>
          </label>
        </div>

        <div>
          <span className="mb-2 block text-sm font-extrabold text-ink/80">加选护理</span>
          <div className="grid gap-2 sm:grid-cols-2">
            {addons.map((addon) => (
              <label
                key={addon.value}
                className={`flex min-h-11 cursor-pointer items-center gap-2 rounded-lg border px-3 font-bold transition ${
                  selectedAddons.includes(addon.value)
                    ? "border-mint-dark bg-mint/25"
                    : "border-[var(--line)] bg-white/80 hover:border-mint-dark/60"
                }`}
              >
                <input
                  type="checkbox"
                  value={addon.value}
                  checked={selectedAddons.includes(addon.value)}
                  onChange={() => toggleAddon(addon.value)}
                  className="accent-mint-dark"
                />
                {addon.label}
              </label>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-extrabold text-ink/80">到店日期</span>
            <input className="control" type="date" required min={minDate} value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-extrabold text-ink/80">时间段</span>
            <select className="control" name="time">
              <option>10:00 - 12:00</option>
              <option>12:00 - 14:00</option>
              <option>14:00 - 16:00</option>
              <option>16:00 - 18:00</option>
              <option>18:00 - 20:00</option>
            </select>
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-2 block text-sm font-extrabold text-ink/80">联系人</span>
            <input className="control" type="text" name="name" placeholder="你的称呼" required />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-extrabold text-ink/80">电话</span>
            <input className="control" type="tel" name="phone" placeholder="用于确认预约" required />
          </label>
        </div>

        <label className="block">
          <span className="mb-2 block text-sm font-extrabold text-ink/80">备注</span>
          <textarea className="control min-h-24 resize-y" name="note" placeholder="例如怕吹风、皮肤敏感、需要接送等" />
        </label>

        <div className="flex flex-col gap-3 rounded-lg border border-[var(--line)] bg-white/75 p-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="block text-sm font-bold text-muted">预估价格</span>
            <strong className="text-3xl font-black text-coral">¥{estimate}</strong>
          </div>
          <button
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-coral px-5 font-extrabold text-white shadow-button transition hover:-translate-y-0.5 hover:bg-coral-dark focus:outline-none focus:ring-4 focus:ring-coral/25"
            type="submit"
          >
            <Send className="size-[18px]" aria-hidden="true" />
            提交预约
          </button>
        </div>
      </form>

      <div
        className={`fixed bottom-6 left-1/2 z-50 w-[min(360px,calc(100%-32px))] -translate-x-1/2 translate-y-4 rounded-lg bg-ink px-5 py-3 text-center font-bold text-white opacity-0 shadow-soft transition ${
          toastVisible ? "toast-enter" : ""
        }`}
        role="status"
        aria-live="polite"
      >
        预约信息已收到，我们会尽快电话确认。
      </div>
    </>
  );
}
