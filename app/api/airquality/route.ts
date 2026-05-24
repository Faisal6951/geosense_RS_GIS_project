import { NextRequest, NextResponse } from 'next/server';
import { pm25ToAqi, aqiToCategory } from '@/lib/colors';

export async function GET(req: NextRequest) {
  const key = process.env.OPENAQ_API_KEY;
  if (!key)
    return NextResponse.json(
      { stations: [], error: 'OPENAQ_API_KEY missing' },
      { status: 500 },
    );

  try {
    // OpenAQ v3 — Fetching stations by country code (PK) instead of a massive radius
    const url = [
      'https://api.openaq.org/v3/locations',
      '?countries_id=109', // Targets stations across Pakistan
      '&limit=100',
    ].join('');

    console.log('Fetching:', url);
    const res = await fetch(url, {
      headers: { 'X-API-Key': key },
      cache: 'no-store',
    });

    if (!res.ok) {
      const text = await res.text();
      console.error('OpenAQ HTTP error:', res.status, text.slice(0, 300));
      return NextResponse.json({ stations: [], error: `OpenAQ ${res.status}` });
    }

    const data = await res.json();

    const stations = (data.results ?? [])
      .map((loc: any) => {
        const sensors = loc.sensors ?? [];

        // Find PM2.5 sensor safely
        const pm25Sensor = sensors.find((s: any) => {
          const name = s.parameter?.name?.toLowerCase() || '';
          const displayName = s.parameter?.displayName?.toLowerCase() || '';
          return (
            name === 'pm25' || name === 'pm2.5' || displayName.includes('pm2.5')
          );
        });

        // Pull the live numerical value
        const pm25 =
          pm25Sensor?.latestMeasurement?.value ??
          pm25Sensor?.latest?.value ??
          pm25Sensor?.summary?.avg ??
          null;

        const aqi = pm25 !== null ? pm25ToAqi(pm25) : 0;

        return {
          id: loc.id,
          name: loc.name ?? 'Station',
          city: loc.locality ?? loc.country?.name ?? 'Unknown',
          lat: loc.coordinates?.latitude ?? 0,
          lng: loc.coordinates?.longitude ?? 0,
          pm25,
          aqi,
          category: aqiToCategory(aqi),
          lastUpdated: loc.datetimeLast?.local ?? '',
        };
      })
      // Safeguard against missing geographical coordinates
      .filter((s: any) => s.lat !== 0 && s.lng !== 0);

    return NextResponse.json({ stations, count: stations.length });
  } catch (err: any) {
    console.error('OpenAQ error:', err.message);
    return NextResponse.json({ stations: [], error: err.message });
  }
}
