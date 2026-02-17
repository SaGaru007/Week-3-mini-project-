export async function getMatches(options?: RequestInit) {
  const API_URL = process.env.SCOREBAT_API_URL;

  if (!API_URL) {
    throw new Error("API URL is missing in environment variables.");
  }

  const res = await fetch(API_URL, options);

  if (!res.ok) {
    throw new Error("Failed to fetch matches");
  }

  const data = await res.json();
  return data.response;
}
