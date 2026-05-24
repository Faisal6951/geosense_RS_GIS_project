import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date") ?? new Date().toISOString().split("T")[0];
  const key  = process.env.FIRMS_API_KEY;

  if (!key) {
    return NextResponse.json({ error: "FIRMS_API_KEY missing in .env.local" }, { status: 500 });
  }

  // Bounding box: W,S,E,N — covers Pakistan + Punjab region
  // Exact format: https://firms.modaps.eosdis.nasa.gov/api/area/csv/{key}/VIIRS_SNPP_NRT/{bbox}/{days}/{date}
  const bbox = "62,23,77,37";
  const days = "1";
  const url  = `https://firms.modaps.eosdis.nasa.gov/api/area/csv/${key}/VIIRS_SNPP_NRT/${bbox}/${days}/${date}`;

  console.log("FIRMS URL:", url);

  try {
    const res  = await fetch(url, { cache: "no-store" });
    const text = await res.text();

    // If response is JSON or starts with { it's an error
    if (!text || text.trim().startsWith("{") || text.trim().startsWith("<")) {
      return NextResponse.json({ fires: [], count: 0, date, debug: text.slice(0, 200) });
    }

    const lines  = text.trim().split("\n");
    if (lines.length < 2) {
      return NextResponse.json({ fires: [], count: 0, date, message: "No data for this date" });
    }

    const header = lines[0].split(",");
    const gi     = (name: string) => header.indexOf(name);

    const fires = lines.slice(1).filter(Boolean).map((line) => {
      const c = line.split(",");
      return {
        lat:        parseFloat(c[gi("latitude")]),
        lng:        parseFloat(c[gi("longitude")]),
        brightness: parseFloat(c[gi("bright_ti4")] ?? "0"),
        frp:        parseFloat(c[gi("frp")] ?? "0"),
        acq_date:   c[gi("acq_date")] ?? date,
        acq_time:   c[gi("acq_time")] ?? "",
        satellite:  c[gi("satellite")] ?? "VIIRS",
        daynight:   (c[gi("daynight")] ?? "D") as "D" | "N",
        confidence: c[gi("confidence")] ?? "nominal",
      };
    }).filter((f) => !isNaN(f.lat) && !isNaN(f.lng));

    return NextResponse.json({ fires, count: fires.length, date });
  } catch (err: any) {
    console.error("FIRMS error:", err.message);
    return NextResponse.json({ fires: [], count: 0, date, error: err.message });
  }
}
