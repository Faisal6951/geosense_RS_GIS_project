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
    { icon: <MapPin size={11} />, label: "REGION", value: "Punjab, Pakistan", color: "var(--sub)" },
  ];

  return (
    <div style={{ height: 40, background: "var(--surface)", borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", flexShrink: 0, zIndex: 40, overflowX: "auto" }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "0 16px", borderRight: "1px solid var(--border)", height: "100%", flexShrink: 0 }}>
          <span style={{ color: item.color }}>{item.icon}</span>
          <div>
            <p style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 8, color: "var(--sub)", letterSpacing: "0.12em", marginBottom: 1 }}>{item.label}</p>
            <p style={{ fontSize: 12, fontWeight: 600, color: item.color, lineHeight: 1 }}>{item.value}</p>
          </div>
        </div>
      ))}
      {activeFire && (
        <div style={{ marginLeft: "auto", padding: "0 16px", display: "flex", alignItems: "center", gap: 6 }}>
          <Flame size={10} style={{ color: "#ef4444" }} />
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "var(--sub)" }}>
            {activeFire.lat.toFixed(4)}, {activeFire.lng.toFixed(4)} · {activeFire.acq_date} · {activeFire.satellite} · FRP {activeFire.frp.toFixed(1)} MW
          </span>
        </div>
      )}
    </div>
  );
}
