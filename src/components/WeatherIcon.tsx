export interface WeatherIconProps {
  code: number;
  className?: string;
}

const CODE_TO_EMOJI: Record<string, string> = {
  "0": "☀️",
  "1": "🌤️",
  "2": "⛅",
  "3": "☁️",
  "45": "🌫️",
  "48": "🌫️",
  "51": "🌦️",
  "53": "🌦️",
  "55": "🌧️",
  "56": "🌧️",
  "57": "🌧️",
  "61": "🌦️",
  "63": "🌧️",
  "65": "🌧️",
  "66": "🌧️",
  "67": "🌧️",
  "71": "🌨️",
  "73": "🌨️",
  "75": "❄️",
  "77": "❄️",
  "80": "🌦️",
  "81": "🌧️",
  "82": "⛈️",
  "85": "🌨️",
  "86": "🌨️",
  "95": "⛈️",
  "96": "⛈️",
  "99": "⛈️",
};

export const weatherCodeToEmoji = (code: number): string =>
  CODE_TO_EMOJI[String(code)] ?? "❔";

export default function WeatherIcon({ code, className }: WeatherIconProps) {
  return (
    <span className={className} role="img" aria-hidden="true">
      {weatherCodeToEmoji(code)}
    </span>
  );
}