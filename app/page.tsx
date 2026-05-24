"use client";
import dynamic from "next/dynamic";
import Header  from "@/components/header/Header";
import Sidebar from "@/components/sidebar/Sidebar";
import StatsBar from "@/components/dashboard/StatsBar";

// Leaflet must be client-only (no SSR)
const MapContainer = dynamic(() => import("@/components/map/MapContainer"), {
  ssr: false,
  loading: () => (
    <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", background: "#080a0d", flexDirection: "column", gap: 12 }}>
      <div style={{ width: 24, height: 24, borderRadius: "50%", border: "2px solid #3b82f6", borderTopColor: "transparent", animation: "spin 0.8s linear infinite" }} />
      <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 11, color: "#64748b", letterSpacing: "0.1em" }}>
        INITIALISING MAP…
      </span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  ),
});

export default function Home() {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", overflow: "hidden", background: "var(--bg)" }}>
      <Header />
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <Sidebar />
        <main style={{ flex: 1, position: "relative", overflow: "hidden" }}>
          <MapContainer />
        </main>
      </div>
      <StatsBar />
    </div>
  );
}
