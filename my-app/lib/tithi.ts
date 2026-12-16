import * as Astronomy from "astronomy-engine";

const TITHIS = [
  "Pratipada",
  "Dwitiya",
  "Tritiya",
  "Chaturthi",
  "Panchami",
  "Shashthi",
  "Saptami",
  "Ashtami",
  "Navami",
  "Dashami",
  "Ekadashi",
  "Dwadashi",
  "Trayodashi",
  "Chaturdashi",
  "Purnima",
];

export type TithiType = {
  tithiNumber: number,
  tithiName: string,
  paksha: string,
  fullName: string,
  elongation: number,
}

export function getHinduTithi(date = new Date()): TithiType {
  const moon = Astronomy.EclipticGeoMoon(date);
  const sun = Astronomy.SunPosition(date);

  const elongation =
    (moon.lon - sun.elon + 360) % 360;

  const tithiNumber =
    Math.floor(elongation / 12) + 1;

  const paksha =
    tithiNumber <= 15 ? "Shukla" : "Krishna";

  const tithiIndex = (tithiNumber - 1) % 15;

  const tithiName =
    tithiNumber === 15
      ? "Purnima"
      : tithiNumber === 30
      ? "Amavasya"
      : TITHIS[tithiIndex];

  return {
    tithiNumber,
    tithiName,
    paksha,
    fullName: `${paksha} ${tithiName}`,
    elongation,
  };
}
