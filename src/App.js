import { useState, useRef } from "react";

const API_KEY = "f8f6667fe63911ae87c144c17f3d8018";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

const weatherThemes = {
  Clear: {
    bg: "linear-gradient(160deg, #FFD700 0%, #FFA500 45%, #e67e00 100%)",
    particles: "☀️",
    count: 6,
    textColor: "#1a2744",
  },
  Clouds: {
    bg: "linear-gradient(160deg, #1a2744 0%, #2c3e6b 50%, #3d527a 100%)",
    particles: "☁️",
    count: 5,
    textColor: "#fff",
  },
  Rain: {
    bg: "linear-gradient(160deg, #0d1b3e 0%, #1a2744 45%, #0a1528 100%)",
    particles: "🌧️",
    count: 8,
    textColor: "#fff",
  },
  Drizzle: {
    bg: "linear-gradient(160deg, #1a2744 0%, #243356 50%, #1a2744 100%)",
    particles: "🌦️",
    count: 7,
    textColor: "#fff",
  },
  Thunderstorm: {
    bg: "linear-gradient(160deg, #060d1f 0%, #0d1b3e 50%, #050b18 100%)",
    particles: "⚡",
    count: 4,
    textColor: "#fff",
  },
  Snow: {
    bg: "linear-gradient(160deg, #c8d8f0 0%, #9ab0d4 50%, #6a8abf 100%)",
    particles: "❄️",
    count: 10,
    textColor: "#1a2744",
  },
  Mist: {
    bg: "linear-gradient(160deg, #2a3a5c 0%, #3d527a 50%, #2a3a5c 100%)",
    particles: "🌫️",
    count: 4,
    textColor: "#fff",
  },
  Haze: {
    bg: "linear-gradient(160deg, #5c4a10 0%, #8a6e1a 50%, #b8921e 100%)",
    particles: "🌫️",
    count: 4,
    textColor: "#fff",
  },
  default: {
    bg: "linear-gradient(160deg, #1a2744 0%, #0d1220 60%, #1a2744 100%)",
    particles: "🌡️",
    count: 3,
    textColor: "#fff",
  },
};

const weatherIcons = {
  Clear: "☀️",
  Clouds: "☁️",
  Rain: "🌧️",
  Drizzle: "🌦️",
  Thunderstorm: "⛈️",
  Snow: "❄️",
  Mist: "🌫️",
  Smoke: "🌫️",
  Haze: "🌫️",
  Fog: "🌫️",
  Tornado: "🌪️",
};

function getWindDir(deg) {
  return ["N","NE","E","SE","S","SW","W","NW"][Math.round(deg / 45) % 8];
}

function formatTime(unix) {
  return new Date(unix * 1000).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function Particles({ emoji, count }) {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none", zIndex: 0 }}>
      {Array.from({ length: count }).map((_, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            fontSize: `${1 + (i % 3) * 0.7}rem`,
            left: `${(i * 17 + 5) % 95}%`,
            top: `${(i * 23 + 8) % 85}%`,
            opacity: 0.1 + (i % 3) * 0.06,
            animation: `float${i % 3} ${4 + (i % 4)}s ease-in-out infinite`,
            animationDelay: `${(i * 0.6) % 3}s`,
          }}
        >
          {emoji}
        </span>
      ))}
    </div>
  );
}

export default function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const inputRef = useRef(null);

  const condition = weather?.weather?.[0]?.main || "default";
  const theme = weatherThemes[condition] || weatherThemes.default;
  const icon = weatherIcons[condition] || "🌡️";
  const tc = theme.textColor;

  const fetchWeather = async () => {
    if (!city.trim()) return;
    setLoading(true);
    setError("");
    setWeather(null);
    try {
      const res = await fetch(
        `${BASE_URL}?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) {
        if (res.status === 404) throw new Error("City not found");
        throw new Error("Failed to fetch weather data");
      }
      const data = await res.json();
      setWeather(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKey = (e) => { if (e.key === "Enter") fetchWeather(); };

  const pageBg = weather
    ? theme.bg
    : "linear-gradient(160deg, #1a2744 0%, #0d1220 60%, #1a2744 100%)";

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Nunito:wght@300;400;600;700;800;900&display=swap');

        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

        body {
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Nunito', sans-serif;
          padding: 24px 16px;
          overflow-x: hidden;
        }

        @keyframes float0 {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-18px) rotate(8deg); }
        }
        @keyframes float1 {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-12px) rotate(-5deg); }
        }
        @keyframes float2 {
          0%,100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-22px) rotate(12deg); }
        }
        @keyframes cardSlide {
          from { opacity: 0; transform: translateY(30px) scale(0.96); }
          to   { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes iconPulse {
          0%,100% { transform: scale(1) translateY(0); }
          50% { transform: scale(1.08) translateY(-6px); }
        }
      `}</style>

      {/* Full-page animated background */}
      <div style={{
        position: "fixed", inset: 0,
        background: pageBg,
        transition: "background 1.4s cubic-bezier(0.4,0,0.2,1)",
        zIndex: -1,
      }} />

      <div style={{ width: "100%", maxWidth: 440, position: "relative", zIndex: 1 }}>

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: 30 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 6 }}>
            <div style={{ flex: 1, height: 1.5, background: "rgba(255,215,0,0.4)" }} />
            <span style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "1.1rem",
              letterSpacing: "0.22em",
              color: "#FFD700",
              textShadow: "0 0 20px rgba(255,215,0,0.5)",
            }}>⛅ Weather Forecast</span>
            <div style={{ flex: 1, height: 1.5, background: "rgba(255,215,0,0.4)" }} />
          </div>
          <p style={{ fontSize: "0.72rem", letterSpacing: "0.14em", color: "rgba(255,215,0,0.5)", fontWeight: 700, textTransform: "uppercase" }}>
            Real-time conditions worldwide
          </p>
        </div>

        {/* Search */}
        <div style={{ position: "relative", marginBottom: 28 }}>
          <span style={{ position: "absolute", left: 18, top: "50%", transform: "translateY(-50%)", fontSize: "1rem", pointerEvents: "none", opacity: 0.6 }}>📍</span>
          <input
            ref={inputRef}
            type="text"
            placeholder="Enter city name…"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            onKeyDown={handleKey}
            style={{
              width: "100%",
              background: "rgba(255,255,255,0.08)",
              backdropFilter: "blur(16px)",
              border: "1.5px solid rgba(255,215,0,0.35)",
              borderRadius: 50,
              padding: "14px 120px 14px 48px",
              fontFamily: "'Nunito', sans-serif",
              fontSize: "1rem",
              fontWeight: 600,
              color: "#fff",
              outline: "none",
              letterSpacing: "0.02em",
            }}
          />
          <button
            onClick={fetchWeather}
            disabled={loading}
            style={{
              position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)",
              background: "#FFD700",
              border: "none",
              borderRadius: 44,
              padding: "9px 22px",
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "1rem",
              letterSpacing: "0.1em",
              color: "#1a2744",
              cursor: "pointer",
              boxShadow: "0 4px 20px rgba(255,215,0,0.4)",
              transition: "background 0.2s",
            }}
          >
            SEARCH
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div style={{
            textAlign: "center", padding: "48px 24px",
            background: "rgba(255,255,255,0.07)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,215,0,0.2)",
            borderRadius: 28,
          }}>
            <div style={{
              width: 48, height: 48,
              border: "3px solid rgba(255,215,0,0.2)",
              borderTopColor: "#FFD700",
              borderRadius: "50%",
              animation: "spin 0.75s linear infinite",
              margin: "0 auto 16px",
            }} />
            <p style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.1rem", letterSpacing: "0.18em", color: "#FFD700" }}>
              Fetching Weather…
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div style={{
            textAlign: "center", padding: "32px 24px",
            background: "rgba(180,20,20,0.15)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,80,80,0.3)",
            borderRadius: 28,
            color: "#ff9090",
          }}>
            <div style={{ fontSize: "2.5rem", marginBottom: 10 }}>🌐</div>
            <p style={{ fontSize: "1rem", fontWeight: 700, letterSpacing: "0.04em" }}>{error}</p>
          </div>
        )}

        {/* Weather Card */}
        {!loading && !error && weather && (
          <div style={{
            background: "rgba(255,255,255,0.09)",
            backdropFilter: "blur(30px)",
            border: "1px solid rgba(255,215,0,0.22)",
            borderRadius: 32,
            overflow: "hidden",
            position: "relative",
            animation: "cardSlide 0.5s cubic-bezier(0.34,1.56,0.64,1) both",
            boxShadow: "0 24px 64px rgba(0,0,0,0.3)",
            color: tc,
          }}>
            <Particles emoji={theme.particles} count={theme.count} />

            {/* Hero section */}
            <div style={{ padding: "36px 32px 24px", textAlign: "center", position: "relative", zIndex: 1 }}>
              <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", opacity: 0.6, marginBottom: 4 }}>
                📍 Current Conditions
              </div>
              <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2.8rem", letterSpacing: "0.06em", lineHeight: 1, marginBottom: 2 }}>
                {weather.name}
              </div>
              <div style={{ fontSize: "0.78rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.55, marginBottom: 24 }}>
                {weather.sys.country}
              </div>

              <div style={{ fontSize: "5.5rem", lineHeight: 1, display: "block", marginBottom: 14, animation: "iconPulse 3s ease-in-out infinite", filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.2))" }}>
                {icon}
              </div>

              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "6rem", lineHeight: 1, letterSpacing: "-2px" }}>
                  {Math.round(weather.main.temp)}
                </span>
                <span style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "2rem", marginTop: 10, opacity: 0.75 }}>°C</span>
              </div>

              <div style={{ fontSize: "1rem", fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", opacity: 0.85, marginBottom: 4 }}>
                {weather.weather[0].description}
              </div>
              <div style={{ fontSize: "0.8rem", fontWeight: 400, opacity: 0.55 }}>
                Feels like {Math.round(weather.main.feels_like)}°C &nbsp;·&nbsp; H: {Math.round(weather.main.temp_max)}° &nbsp; L: {Math.round(weather.main.temp_min)}°
              </div>
            </div>

            {/* Yellow accent bar */}
            <div style={{ height: 2, background: "linear-gradient(90deg, transparent, #FFD700 30%, #FFD700 70%, transparent)", opacity: 0.5, margin: "0 24px" }} />

            {/* Stats grid */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "20px 24px" }}>
              {[
                { icon: "💧", label: "Humidity", val: `${weather.main.humidity}%`, sub: "Relative humidity" },
                { icon: "💨", label: "Wind", val: `${weather.wind.speed} m/s`, sub: `${getWindDir(weather.wind.deg)} direction` },
                { icon: "👁️", label: "Visibility", val: weather.visibility ? `${(weather.visibility / 1000).toFixed(1)} km` : "N/A", sub: "Clear sight" },
                { icon: "🌡️", label: "Pressure", val: `${weather.main.pressure}`, sub: "hPa" },
              ].map(({ icon: si, label, val, sub }) => (
                <div key={label} style={{
                  background: "rgba(255,255,255,0.07)",
                  border: "0.5px solid rgba(255,215,0,0.18)",
                  borderRadius: 18,
                  padding: "14px 16px",
                  position: "relative",
                  overflow: "hidden",
                  color: tc,
                }}>
                  <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: "linear-gradient(90deg, transparent, rgba(255,215,0,0.45), transparent)" }} />
                  <span style={{ fontSize: "1.2rem", display: "block", marginBottom: 6 }}>{si}</span>
                  <div style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.5, marginBottom: 4 }}>{label}</div>
                  <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.5rem", letterSpacing: "0.04em", color: "#FFD700" }}>{val}</div>
                  <div style={{ fontSize: "0.68rem", opacity: 0.5, marginTop: 2 }}>{sub}</div>
                </div>
              ))}
            </div>

            {/* Yellow accent bar */}
            <div style={{ height: 2, background: "linear-gradient(90deg, transparent, #FFD700 30%, #FFD700 70%, transparent)", opacity: 0.5, margin: "0 24px" }} />

            {/* Sun row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, padding: "16px 24px 28px" }}>
              {[
                { emoji: "🌅", label: "Sunrise", val: formatTime(weather.sys.sunrise) },
                { emoji: "🌇", label: "Sunset", val: formatTime(weather.sys.sunset) },
              ].map(({ emoji: se, label, val }) => (
                <div key={label} style={{
                  background: "rgba(255,215,0,0.1)",
                  border: "0.5px solid rgba(255,215,0,0.25)",
                  borderRadius: 18,
                  padding: "14px 16px",
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  color: tc,
                }}>
                  <span style={{ fontSize: "1.8rem" }}>{se}</span>
                  <div>
                    <div style={{ fontSize: "0.62rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", opacity: 0.55 }}>{label}</div>
                    <div style={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: "1.2rem", color: "#FFD700", letterSpacing: "0.05em" }}>{val}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer credit */}
        <div style={{
          textAlign: "center",
          marginTop: 28,
          fontSize: "0.76rem",
          fontWeight: 700,
          letterSpacing: "0.1em",
          textTransform: "uppercase",
          color: "rgba(255,215,0,0.55)",
        }}>
          Created by: <span style={{ color: "#FFD700", fontWeight: 900 }}>Franz Jowen Rances</span>
        </div>
      </div>
    </>
  );
}