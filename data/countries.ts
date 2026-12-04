import { Continent, CountryInfo } from "@/types/news";

export const CONTINENTS: { name: Continent; lat: number; lng: number }[] = [
  { name: "Asia", lat: 24, lng: 90 },
  { name: "Europe", lat: 50, lng: 10 },
  { name: "North America", lat: 40, lng: -100 },
  { name: "South America", lat: -15, lng: -60 },
  { name: "Middle East", lat: 26, lng: 45 },
  { name: "Africa", lat: 5, lng: 20 },
  { name: "Oceania", lat: -25, lng: 135 },
];

export const COUNTRIES: CountryInfo[] = [
  { name: "Bangladesh", slug: "bangladesh", continent: "Asia", isoNumeric: "050", code: "BD", lat: 23.685, lng: 90.3563 },
  { name: "United States", slug: "united-states", continent: "North America", isoNumeric: "840", code: "US", lat: 37.0902, lng: -95.7129 },
  { name: "United Kingdom", slug: "united-kingdom", continent: "Europe", isoNumeric: "826", code: "GB", lat: 55.3781, lng: -3.436 },
  { name: "India", slug: "india", continent: "Asia", isoNumeric: "356", code: "IN", lat: 20.5937, lng: 78.9629 },
  { name: "Japan", slug: "japan", continent: "Asia", isoNumeric: "392", code: "JP", lat: 36.2048, lng: 138.2529 },
  { name: "China", slug: "china", continent: "Asia", isoNumeric: "156", code: "CN", lat: 35.8617, lng: 104.1954 },
  { name: "Germany", slug: "germany", continent: "Europe", isoNumeric: "276", code: "DE", lat: 51.1657, lng: 10.4515 },
  { name: "France", slug: "france", continent: "Europe", isoNumeric: "250", code: "FR", lat: 46.2276, lng: 2.2137 },
  { name: "Canada", slug: "canada", continent: "North America", isoNumeric: "124", code: "CA", lat: 56.1304, lng: -106.3468 },
  { name: "Brazil", slug: "brazil", continent: "South America", isoNumeric: "076", code: "BR", lat: -14.235, lng: -51.9253 },
  { name: "Argentina", slug: "argentina", continent: "South America", isoNumeric: "032", code: "AR", lat: -38.4161, lng: -63.6167 },
  { name: "Saudi Arabia", slug: "saudi-arabia", continent: "Middle East", isoNumeric: "682", code: "SA", lat: 23.8859, lng: 45.0792 },
  { name: "United Arab Emirates", slug: "united-arab-emirates", continent: "Middle East", isoNumeric: "784", code: "AE", lat: 23.4241, lng: 53.8478 },
  { name: "Turkey", slug: "turkey", continent: "Middle East", isoNumeric: "792", code: "TR", lat: 38.9637, lng: 35.2433 },
  { name: "Egypt", slug: "egypt", continent: "Africa", isoNumeric: "818", code: "EG", lat: 26.8206, lng: 30.8025 },
  { name: "South Africa", slug: "south-africa", continent: "Africa", isoNumeric: "710", code: "ZA", lat: -30.5595, lng: 22.9375 },
  { name: "Nigeria", slug: "nigeria", continent: "Africa", isoNumeric: "566", code: "NG", lat: 9.082, lng: 8.6753 },
  { name: "Kenya", slug: "kenya", continent: "Africa", isoNumeric: "404", code: "KE", lat: -0.0236, lng: 37.9062 },
  { name: "Australia", slug: "australia", continent: "Oceania", isoNumeric: "036", code: "AU", lat: -25.2744, lng: 133.7751 },
  { name: "New Zealand", slug: "new-zealand", continent: "Oceania", isoNumeric: "554", code: "NZ", lat: -40.9006, lng: 174.886 },
  { name: "South Korea", slug: "south-korea", continent: "Asia", isoNumeric: "410", code: "KR", lat: 35.9078, lng: 127.7669 },
  { name: "Singapore", slug: "singapore", continent: "Asia", isoNumeric: "702", code: "SG", lat: 1.3521, lng: 103.8198 },
  { name: "Italy", slug: "italy", continent: "Europe", isoNumeric: "380", code: "IT", lat: 41.8719, lng: 12.5674 },
  { name: "Spain", slug: "spain", continent: "Europe", isoNumeric: "724", code: "ES", lat: 40.4637, lng: -3.7492 },
  { name: "Ukraine", slug: "ukraine", continent: "Europe", isoNumeric: "804", code: "UA", lat: 48.3794, lng: 31.1656 },
  { name: "Mexico", slug: "mexico", continent: "North America", isoNumeric: "484", code: "MX", lat: 23.6345, lng: -102.5528 },
  { name: "Indonesia", slug: "indonesia", continent: "Asia", isoNumeric: "360", code: "ID", lat: -0.7893, lng: 113.9213 },
  { name: "Pakistan", slug: "pakistan", continent: "Asia", isoNumeric: "586", code: "PK", lat: 30.3753, lng: 69.3451 },
];

export function getCountryBySlug(slug: string): CountryInfo | undefined {
  return COUNTRIES.find((c) => c.slug.toLowerCase() === slug.toLowerCase());
}

export function getCountryByIso(isoNumeric: string): CountryInfo | undefined {
  const padded = isoNumeric.padStart(3, "0");
  return COUNTRIES.find((c) => c.isoNumeric === padded);
}
