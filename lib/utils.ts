import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDegree(deg: number, min: number = 0): string {
  return `${deg.toString().padStart(2, '0')}°${min.toString().padStart(2, '0')}'`;
}

export function getZodiacGlyph(sign: string): string {
  const glyphs: Record<string, string> = {
    Aries: "♈",
    Taurus: "♉",
    Gemini: "♊",
    Cancer: "♋",
    Leo: "♌",
    Virgo: "♍",
    Libra: "♎",
    Scorpio: "♏",
    Sagittarius: "♐",
    Capricorn: "♑",
    Aquarius: "♒",
    Pisces: "♓",
  };
  return glyphs[sign] || "✦";
}

export function getCelestialGlyph(body: string): string {
  const glyphs: Record<string, string> = {
    Sun: "☉",
    Moon: "☽",
    Mercury: "☿",
    Venus: "♀",
    Mars: "♂",
    Jupiter: "♃",
    Saturn: "♄",
    Uranus: "♅",
    Neptune: "♆",
    Pluto: "♇",
    Ascendant: "AC",
    Midheaven: "MC",
    NorthNode: "☊",
  };
  return glyphs[body] || "•";
}

export function getAspectGlyph(type: string): string {
  const glyphs: Record<string, string> = {
    conjunction: "☌",
    opposition: "☍",
    trine: "△",
    square: "□",
    sextile: "⚹",
    quincunx: "⚻",
  };
  return glyphs[type] || "—";
}
