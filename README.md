# GeoSense — Pakistan RS & GIS Environmental Monitor

Real-time satellite remote sensing tool: crop fire detection + air quality + vegetation health for Punjab, Pakistan.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Your API keys are already in .env.local — no changes needed

# 3. Run
npm run dev
```

Open http://localhost:3000

## Features
- 🛰 NASA MODIS satellite imagery (real tiles from NASA GIBS)
- 🔥 Live fire hotspots from NASA FIRMS VIIRS
- 💨 Air quality stations from OpenAQ v3
- 🌿 NDVI vegetation health layer (NASA GIBS)
- 🌤 Click anywhere → weather panel (Open-Meteo, no key needed)
- 🔍 Location search (Nominatim)

## API Keys Already Configured
- FIRMS: `c2811911f4221d9c1e7eb934e7f2ba07`
- OpenAQ: already in .env.local

## FIRMS URL Format Used
```
https://firms.modaps.eosdis.nasa.gov/api/area/csv/{KEY}/VIIRS_SNPP_NRT/{W,S,E,N}/{days}/{date}
```
Bounding box `62,23,77,37` covers Pakistan.

## Deploy to Vercel
```bash
npx vercel deploy
```
Add the env vars from .env.local in the Vercel dashboard.
