const NASA_APOD_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic/";

export async function getAstronomyPicture(date, signal) {
  const params = new URLSearchParams({
    date,
    api_key: "DEMO_KEY",
  });

  const response = await fetch(`${NASA_APOD_URL}?${params.toString()}`, { signal });

  if (!response.ok) {
    throw new Error("NASA's astronomy picture could not be loaded. Please try another date.");
  }

  const data = await response.json();
  const picture = Array.isArray(data) ? data[0] : data;

  if (!picture || !picture.title) {
    throw new Error("No astronomy picture was found for this date.");
  }

  return picture;
}
