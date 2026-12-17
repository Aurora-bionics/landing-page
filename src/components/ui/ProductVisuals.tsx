import { Heart, Lightbulb, Navigation, Sun, Thermometer, Wind } from "lucide-react";
import type { ReactNode } from "react";
import Image from "next/image";
import { photos } from "@/content/photos";

function Chip({
  icon,
  label,
  value,
  className = "",
}: {
  icon: ReactNode;
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div
      className={`absolute flex items-center gap-2.5 rounded-2xl bg-white/95 p-2.5 pr-4 backdrop-blur float-shadow ${className}`}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-plum-tint text-plum">
        {icon}
      </span>
      <div>
        <p className="text-[10px] text-ink-mute">{label}</p>
        <p className="text-[13px] font-semibold text-ink">{value}</p>
      </div>
    </div>
  );
}

/* ---------------- Aurora Pulse: wearable belt ---------------- */
export function PulseVisual() {
  const photo = photos.pulseBeltRender;
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="aurora-blob h-56 w-56 bg-plum-mid/25" />
      <div className="relative aspect-[1248/862] w-[84%] overflow-hidden rounded-[1.75rem] ring-1 ring-black/5 float-shadow">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 520px, 85vw"
          className="object-cover"
        />
      </div>
      <Chip icon={<Heart size={15} />} label="Baby's heartbeat" value="146 bpm" className="left-[6%] top-[9%]" />
      <Chip icon={<Wind size={15} />} label="Contractions" value="Tracked" className="right-[6%] top-[14%] hidden sm:flex" />
      <Chip icon={<Sun size={15} />} label="Power" value="Solar-ready" className="bottom-[8%] right-[8%]" />
    </div>
  );
}

/* ---------------- Aurora Cradle: 3-in-1 neonatal unit ---------------- */
export function CradleVisual() {
  const photo = photos.cradleRender;
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="aurora-blob h-56 w-72 bg-[#7cc4ff]/30" />
      <div className="relative h-[92%] w-[70%]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(min-width: 1024px) 420px, 70vw"
          className="object-contain mix-blend-multiply"
        />
      </div>
      <Chip icon={<Thermometer size={15} />} label="Incubation" value="Warmth" className="left-[5%] top-[12%]" />
      <Chip icon={<Lightbulb size={15} />} label="Phototherapy" value="Jaundice care" className="bottom-[16%] left-[4%] hidden sm:flex" />
      <Chip icon={<Wind size={15} />} label="Resuscitation" value="Ready" className="bottom-[8%] right-[5%]" />
    </div>
  );
}

/* ---------------- ANROBS & MNROBS: oxygen blender ---------------- */
export function OxygenVisual() {
  const value = 40;
  const arc = 75; // 270° of a 100-length circle
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <div className="aurora-blob h-56 w-56 bg-teal-bright/30" />
      <div className="relative flex flex-col items-center rounded-[2rem] bg-white px-10 pb-7 pt-9 float-shadow">
        <div className="relative h-44 w-44">
          <svg viewBox="0 0 200 200" className="h-full w-full rotate-[135deg]" aria-hidden>
            <circle cx="100" cy="100" r="82" fill="none" stroke="var(--teal-tint)" strokeWidth="14" pathLength={100} strokeDasharray={`${arc} 100`} strokeLinecap="round" />
            <circle cx="100" cy="100" r="82" fill="none" stroke="url(#o2)" strokeWidth="14" pathLength={100} strokeDasharray={`${(value / 100) * arc} 100`} strokeLinecap="round" />
            <defs>
              <linearGradient id="o2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2dd4bf" />
                <stop offset="100%" stopColor="#0d8f80" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="font-heading text-4xl font-extrabold text-ink">{value}%</p>
            <p className="text-xs font-medium text-ink-mute">FiO₂</p>
          </div>
        </div>
        <div className="mt-2 flex rounded-full bg-sand p-1 text-xs font-semibold">
          <span className="rounded-full bg-ink px-4 py-1.5 text-white">Auto</span>
          <span className="px-4 py-1.5 text-ink-mute">Manual</span>
        </div>
      </div>
      <Chip icon={<Wind size={15} />} label="Flow" value="6 L/min" className="left-[6%] top-[14%]" />
      <Chip icon={<Heart size={15} />} label="SpO₂" value="94%" className="bottom-[12%] right-[6%]" />
    </div>
  );
}

/* ---------------- Aurora Care: the real app ---------------- */
export function CareVisual() {
  const screen = photos.careAppScreen;
  return (
    <div className="relative flex h-full w-full items-center justify-center py-6">
      <div className="aurora-blob h-56 w-56 bg-rose/35" />
      <div className="relative w-[190px] rounded-[2.2rem] bg-ink p-[7px] float-shadow sm:w-[210px]">
        <div className="relative overflow-hidden rounded-[1.85rem] bg-white">
          <div className="relative flex h-7 items-center justify-between px-5 text-[9px] font-semibold text-ink">
            <span>9:41</span>
            <span className="absolute left-1/2 top-1.5 h-[18px] w-[68px] -translate-x-1/2 rounded-full bg-ink" />
            <span className="h-1.5 w-3 rounded-[2px] border border-ink/70" />
          </div>
          <Image
            src={screen.src}
            alt={screen.alt}
            placeholder="blur"
            sizes="210px"
            className="block h-auto w-full"
          />
        </div>
      </div>
      <Chip icon={<Heart size={15} />} label="Live monitor" value="Belt connected" className="left-[5%] top-[16%]" />
      <Chip icon={<Navigation size={15} />} label="Emergency" value="Nearest hospital" className="bottom-[12%] right-[5%]" />
    </div>
  );
}
