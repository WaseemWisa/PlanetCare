<<<<<<< HEAD
# PlantCare Dashboard

React + Vite dashboard for the Smart Automatic Plant Watering System, driven by `src/data/soil_monitor_readings.csv`.

    npm install   # requires Node 20.19+ or 22.12+
    npm run dev

## Structure

    src/
      App.jsx / App.css        page layout
      data.js                  loads + parses the CSV, ADC calibration, time ranges
      data/soil_monitor_readings.csv
      hooks/useNow.js          live date & time
      hooks/useAnimatedNumber.js  eased number tween for stat cards
      hooks/useTweenedPoints.js   eased chart-point tween
      hooks/useReplay.js       plays CSV rows back as a live feed (one every 2 s)
      styles/base.css          theme variables, reset, shared .card
      components/
        Sidebar, Header, StatCard, DateCard
        TrendCard              card shell + title, wraps Chart; optional `ranges` prop adds the dropdown
        RangeSelect            styled native <select>
        Chart                  dependency-free SVG area chart
        SystemStatus           health ring + checklist (driven by Soil State + Pump columns)

## Notes
- Soil ADC -> % uses `ADC_DRY` / `ADC_WET` in `src/data.js`; calibrate for your sensor.
- The dashboard replays one CSV row every 2 s (`UPDATE_INTERVAL_MS` in `src/data.js`) and loops at the end.
- The CSV spans ~20 s. Add longer windows to `RANGE_DEFS` in `data.js` as you log more data.
- Optional: put the plant hero photo at `public/plant-hero.png`.
=======
# PlanetCare
PlantCare Dashboard
>>>>>>> 4a686d9ab80752d8d6880584aac8e062e7d2dfae
