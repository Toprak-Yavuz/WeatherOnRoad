export const SEV = {
  ok:      { light: '#1e8e3e', dark: '#6dd58c' },
  info:    { light: '#1a73e8', dark: '#a8c7fa' },
  warning: { light: '#f29900', dark: '#fdd663' },
  severe:  { light: '#d93025', dark: '#f2837b' },
};

export function wmoToCondition(code) {
  if (code === 0)                                      return { label: 'Clear',          icon: 'sunny' };
  if (code <= 2)                                       return { label: 'Partly cloudy',  icon: 'partly_cloudy_day' };
  if (code === 3)                                      return { label: 'Cloudy',          icon: 'cloudy' };
  if (code === 45 || code === 48)                      return { label: 'Fog',             icon: 'foggy' };
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) return { label: 'Rain', icon: 'rainy' };
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return { label: 'Snow', icon: 'weather_snowy' };
  if (code >= 95 && code <= 99)                        return { label: 'Thunderstorm',   icon: 'thunderstorm' };
  return { label: 'Cloudy', icon: 'cloudy' };
}

export function classifySeverity(code, precipMm, windKmh, gustKmh, visibilityM) {
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'severe';
  if (code >= 95 && code <= 99) return 'severe';
  if (gustKmh >= 65) return 'severe';
  if (visibilityM < 200) return 'severe';

  if (precipMm >= 4 || code === 65 || code === 67 || code === 82) return 'warning';
  if ((code === 45 || code === 48) && visibilityM < 1000) return 'warning';
  if (gustKmh >= 45) return 'warning';

  if ((code >= 51 && code <= 63) || code === 80 || code === 81) return 'info';

  return 'ok';
}
