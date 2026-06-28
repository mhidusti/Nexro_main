"use client"; // 👈 این کامپوننت را به کلاینت کامپوننت تبدیل می‌کند

import dynamic from "next/dynamic";

// حالا استفاده از ssr: false در اینجا کاملاً مجاز است
const DynamicHero = dynamic(() => import("./Hero"), {
  ssr: false,
});

export default function HeroWrapper() {
  return <DynamicHero />;
}