import { useEffect, useState } from "react";
import { getAstronomyPicture } from "../services/nasaApi";
import "./NasaDiscoveries.css";

const today = new Date().toISOString().slice(0, 10);

function cleanText(value = "") {
  return new DOMParser().parseFromString(value, "text/html").body.textContent || "";
}

function formatDate(date) {
  return new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function NasaDiscoveries() {
  const [selectedDate, setSelectedDate] = useState(today);
  const [picture, setPicture] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPicture() {
      setLoading(true);
      setError("");
      setPicture(null);

      try {
        const result = await getAstronomyPicture(selectedDate, controller.signal);
        setPicture(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message || "Something went wrong. Please try again.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadPicture();
    return () => controller.abort();
  }, [selectedDate]);

  function changeDate(days) {
    const date = new Date(`${selectedDate}T12:00:00`);
    date.setDate(date.getDate() + days);
    setSelectedDate(date.toISOString().slice(0, 10));
  }

  return (
    <main className="nasa-page">
      <section className="nasa-heading">
        <p className="eyebrow">NASA • ASTRONOMY PICTURE OF THE DAY</p>
        <h1>Discover the Cosmos</h1>
        <p>
          Every day, NASA shares a new view of our universe, along with an
          explanation from astronomers. Explore the universe one day at a time.
        </p>
      </section>

      <section className="nasa-content" aria-live="polite">
        <div className="nasa-date-bar">
          <button
            className="nasa-nav-button"
            onClick={() => changeDate(-1)}
            disabled={selectedDate <= "1995-06-16" || loading}
          >
            ← Previous day
          </button>

          <label className="nasa-date-label">
            Choose a date
            <input
              type="date"
              value={selectedDate}
              min="1995-06-16"
              max={today}
              onChange={(event) => setSelectedDate(event.target.value)}
            />
          </label>

          <button
            className="nasa-nav-button"
            onClick={() => changeDate(1)}
            disabled={selectedDate >= today || loading}
          >
            Next day →
          </button>
        </div>

        {loading && (
          <div className="nasa-message">
            <div className="nasa-loader" />
            <p>Receiving signals from NASA...</p>
          </div>
        )}

        {!loading && error && (
          <div className="nasa-message nasa-error" role="alert">
            <h2>Signal lost</h2>
            <p>{error}</p>
            <button className="nasa-nav-button" onClick={() => setSelectedDate(today)}>
              Return to today
            </button>
          </div>
        )}

        {!loading && picture && (
          <article className="nasa-card">
            <div className="nasa-media">
              {picture.hdurl && (
                <img
                  src={picture.hdurl}
                  alt={cleanText(picture.alt || picture.title)}
                  loading="lazy"
                />
              )}
              {picture.media_type === "video" && (
                <p className="nasa-video-note">
                  <span>▶</span> Today's NASA feature is a video.
                </p>
              )}
            </div>

            <div className="nasa-details">
              <p className="nasa-date">{formatDate(picture.date || selectedDate)}</p>
              <h2>{picture.title}</h2>
              <p className="nasa-explanation">{cleanText(picture.explanation)}</p>

              {(picture.credit || picture.copyright) && (
                <p className="nasa-credit">
                  Image credit: {cleanText(picture.credit || picture.copyright)}
                </p>
              )}

              <a
                className="btn btn-primary nasa-open-link"
                href={picture.permalink || picture.url}
                target="_blank"
                rel="noreferrer"
              >
                Explore on NASA ↗
              </a>
            </div>
          </article>
        )}
      </section>

      <p className="nasa-attribution">
        Images and astronomy explanations provided by NASA's Astronomy Picture of the Day.
      </p>
    </main>
  );
}
