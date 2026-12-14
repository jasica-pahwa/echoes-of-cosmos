const NASA_APOD_URL = "https://science.nasa.gov/wp-json/wp/v2/apod-basic/";
const NASA_API_KEY = import.meta.env.VITE_NASA_API_KEY || "DEMO_KEY";

export async function getAstronomyPicture(date, signal) {
  // NASA's new APOD feed uses YYMMDD in its single-picture URL.
  const [year, month, day] = date.split("-");
  const dateCode = `${year.slice(-2)}${month}${day}`;
  const params = new URLSearchParams({ api_key: NASA_API_KEY });

  const response = await fetch(`${NASA_APOD_URL}${dateCode}?${params.toString()}`, { signal });

  if (!response.ok) {
    throw new Error("NASA's astronomy picture could not be loaded. Please try another date.");
  }

  const data = await response.json();
  const picture = Array.isArray(data) ? data.find((item) => item.date === date) : data;

  if (!picture || !picture.title) {
    throw new Error(`NASA did not return an astronomy picture for ${date}. Please choose another date.`);
  }

  if (picture.date && picture.date !== date) {
    throw new Error(`NASA returned a different date (${picture.date}). Please try again.`);
  }

  return picture;
}
