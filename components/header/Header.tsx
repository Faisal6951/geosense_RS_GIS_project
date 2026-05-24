"use client";
import { Satellite, Search, X, Menu } from "lucide-react";
import { useState } from "react";
import { useMapStore } from "@/lib/store";

interface HeaderProps {
  onToggleSidebar: () => void;
  sidebarOpen: boolean;
}

export default function Header({ onToggleSidebar, sidebarOpen }: HeaderProps) {
  const [query, setQuery]     = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState("");
  const setMapView            = useMapStore((s) => s.setMapView);

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true); setError("");
    try {
      const res  = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      if (data.lat && data.lng) { setMapView([data.lat, data.lng], 10); setQuery(""); }
      else setError("Not found");
    } catch { setError("Failed"); }
    finally { setLoading(false); }
  }

  return (
    <header style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)" }}
      className="flex items-center gap-2 sm:gap-4 px-2 sm:px-4 h-12 shrink-0 z-50">
      {/* Hamburger for mobile */}
      <button
        onClick={onToggleSidebar}
        className="p-1.5 rounded-md md:hidden flex-shrink-0"
        style={{ color: "var(--sub)", background: "transparent", border: "none", cursor: "pointer" }}
        aria-label="Toggle sidebar"
      >
        <Menu size={18} />
      </button>

      {/* Logo */}
      <div className="flex items-center gap-2 shrink-0">
        <Satellite size={15} style={{ color: "var(--sat)" }} />
        <span className="hidden xs:inline" style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 13, fontWeight: 600, letterSpacing: "0.12em", color: "var(--text)" }}>
          GEOSENSE
        </span>
        <span className="hidden sm:flex items-center gap-1 ml-1">
          <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#22c55e", display: "inline-block", animation: "pulse 2s infinite" }} />
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 9, color: "var(--sub)", letterSpacing: "0.1em" }}>LIVE</span>
        </span>
      </div>

      <div className="hidden sm:block" style={{ width: 1, height: 20, background: "var(--border)" }} />

      {/* Search */}
      <form onSubmit={handleSearch} className="flex items-center gap-2 flex-1 max-w-xs sm:max-w-sm">
        <div className="flex items-center gap-2 flex-1 px-2 sm:px-3 h-8 rounded-lg"
          style={{ background: "var(--surface2)", border: "1px solid var(--border)" }}>
          <Search size={12} style={{ color: "var(--sub)", flexShrink: 0 }} />
          <input value={query} onChange={(e) => { setQuery(e.target.value); setError(""); }}
            placeholder="Search…"
            className="min-w-0"
            style={{ flex: 1, background: "transparent", border: "none", outline: "none", fontSize: 13, color: "var(--text)" }} />
          {query && <button type="button" onClick={() => setQuery("")}><X size={11} style={{ color: "var(--sub)" }} /></button>}
        </div>
        <button type="submit" disabled={loading || !query.trim()}
          className="hidden xs:block"
          style={{ height: 32, padding: "0 12px", borderRadius: 8, fontSize: 12, fontFamily: "'JetBrains Mono',monospace",
            background: "var(--surface2)", border: "1px solid var(--border)", color: "var(--sub)", cursor: "pointer" }}>
          {loading ? "…" : "Go"}
        </button>
        {error && <span className="hidden sm:inline" style={{ fontSize: 11, color: "var(--fire)" }}>{error}</span>}
      </form>

      <div className="ml-auto hidden md:block">
        <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: 10, color: "var(--sub)", letterSpacing: "0.08em" }}>
          RS &amp; GIS TOOL · PAKISTAN
        </span>
      </div>
    </header>
  );
}
