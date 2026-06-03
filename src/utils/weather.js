import { wmoToCondition, classifySeverity } from './severity.js';

export async function fetchWeatherForWaypoint(lat, lon, arrivalTime) {
  const url =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${lat.toFixed(4)}&longitude=${lon.toFixed(4)}` +
    `&hourly=temperature_2m,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,visibility` +
    `&forecast_days=7&timezone=auto`;
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const data = await res.json();
    const { hourly } = data;

    // Find the hourly index closest to arrivalTime
    let closestIdx = 0;
    let minDiff = Infinity;
    for (let i = 0; i < hourly.time.length; i++) {
      const diff = Math.abs(new Date(hourly.time[i]).getTime() - arrivalTime);
      if (diff < minDiff) { minDiff = diff; closestIdx = i; }
    }

    const code = hourly.weather_code[closestIdx] ?? 0;
    const tempC = Math.round(hourly.temperature_2m[closestIdx] ?? 0);
    const precipMm = hourly.precipitation[closestIdx] ?? 0;
    const windKmh = hourly.wind_speed_10m[closestIdx] ?? 0;
    const gustKmh = hourly.wind_gusts_10m[closestIdx] ?? 0;
    const visibilityM = hourly.visibility[closestIdx] ?? 10000;

    const { label: conditionLabel, icon } = wmoToCondition(code);
    const severity = classifySeverity(code, precipMm, windKmh, gustKmh, visibilityM);

    return { tempC, code, conditionLabel, icon, precipMm, windKmh, gustKmh, visibilityM, severity };
  } catch {
    return null;
  }
}
