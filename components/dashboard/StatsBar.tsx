"use client";
import { Flame, Wind, Thermometer, MapPin } from "lucide-react";
import { useMapStore } from "@/lib/store";
import { CATEGORY_COLOR } from "@/lib/colors";

export default function StatsBar() {
  const { activeWeather, activeStation, activeFire } = useMapStore();

  const items = [
    { icon: <Flame size={11} />, label: "ACTIVE FIRES", value: "—", color: "#ef4444" },
    { icon: <Wind size={11} />,  label: "AQI",          value: activeStation ? `${activeStation.aqi} · ${activeStation.category}` : "—", color: activeStation ? CATEGORY_COLOR[activeStation.category] : "var(--sub)" },
    { icon: <Thermometer size={11} />, label: "TEMP", value: activeWeather ? `${activeWeather.current.temperature}°C` : "—", color: "#3b82f6" },
    { icon: <MapPin size={11} />, label: "REGION", value: "Punjab, PK", color: "var(--sub)" },
  ];

  return (
    <div className="h-8 sm:h-10 flex items-center shrink-0 z-40 overflow-x-auto" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}>
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-1.5 sm:gap-2 px-2 sm:px-4 h-full shrink-0" style={{ borderRight: "1px solid var(--border)" }}>
          <span style={{ color: item.color }}>{item.icon}</span>
          <div>
            <p className="hidden sm:block" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: "var(--sub)", letterSpacing: "0.12em", marginBottom: 1 }}>{item.label}</p>
            <p className="text-[10px] sm:text-xs font-semibold leading-none" style={{ color: item.color }}>{item.value}</p>
          </div>
        </div>
      ))}
      {activeFire && (
        <div className="ml-auto px-2 sm:px-4 flex items-center gap-1.5 shrink-0">
          <Flame size={10} style={{ color: "#ef4444" }} />
          <span className="hidden sm:inline" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "var(--sub)" }}>
            {activeFire.lat.toFixed(4)}, {activeFire.lng.toFixed(4)} · {activeFire.acq_date} · {activeFire.satellite} · FRP {activeFire.frp.toFixed(1)} MW
          </span>
          <span className="sm:hidden" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: "var(--sub)" }}>
            {activeFire.lat.toFixed(2)}, {activeFire.lng.toFixed(2)}
          </span>
        </div>
      )}
    </div>
  );
}
