"use client";

import { useState } from "react";
import {
  Play,
  Video,
  X,
  Link as LinkIcon,
  AlertCircle,
  Sparkles,
} from "lucide-react";

import Popup from "@/components/Popup";
import "@/styles/page.css";

type VideoSource =
  | { type: "youtube"; url: string }
  | { type: "direct"; url: string };

export default function Home() {
  const [url, setUrl] = useState("");
  const [video, setVideo] = useState<VideoSource | null>(null);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState("");

  const handleRun = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const parsed = new URL(url.trim());

      if (!["http:", "https:"].includes(parsed.protocol)) {
        throw new Error("Invalid protocol");
      }

      // YouTube URL detection
      const hostname = parsed.hostname.toLowerCase();
      let videoId = "";

      if (
        hostname === "youtu.be" ||
        hostname.endsWith(".youtube.com") ||
        hostname === "youtube.com"
      ) {
        if (hostname === "youtu.be") {
          videoId = parsed.pathname.split("/").filter(Boolean)[0] || "";
        } else if (parsed.pathname === "/watch") {
          videoId = parsed.searchParams.get("v") || "";
        } else {
          videoId =
            parsed.pathname.match(/^\/(?:embed|shorts|live)\/([^/?]+)/)?.[1] ||
            "";
        }

        if (!/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
          throw new Error("Invalid YouTube URL");
        }

        setVideo({
          type: "youtube",
          url: `https://www.youtube-nocookie.com/embed/${videoId}`,
        });
      } else {
        // Direct video URL
        const extension = parsed.pathname.split(".").pop()?.toLowerCase();

        if (!["mp4", "webm", "ogg"].includes(extension || "")) {
          throw new Error("Unsupported video format");
        }

        setVideo({
          type: "direct",
          url: parsed.href,
        });
      }

      setOpen(true);
    } catch {
      setError(
        "Please enter a valid YouTube URL or direct MP4, WebM, or OGG video URL.",
      );
    }
  };

  const closePopup = () => {
    setOpen(false);
  };

  return (
    <>
      <section className="player-section">
        <div className="brand">
          <div className="brand-icon">
            <Video size={24} />
          </div>
          <span>VIDEOPLAY</span>
          <span className="brand-badge">PLAYER</span>
        </div>

        <div className="hero-icon">
          <Play size={34} fill="currentColor" />
        </div>

        <span className="eyebrow">
          <Sparkles size={14} />
          YOUR VIDEO EXPERIENCE
        </span>

        <h1>
          Play anything.
          <br />
          <span>Anywhere.</span>
        </h1>

        <p className="hero-description">
          Paste your video URL below and start watching instantly in our
          beautiful popup player.
        </p>

        <form className="url-form" onSubmit={handleRun}>
          <div className="input-wrapper">
            <LinkIcon size={19} />

            <input
              type="url"
              placeholder="Paste your video URL here..."
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                setError("");
              }}
              required
            />

            {url && (
              <button
                type="button"
                className="clear-button"
                onClick={() => {
                  setUrl("");
                  setError("");
                }}
                aria-label="Clear URL"
              >
                <X size={17} />
              </button>
            )}
          </div>

          {error && (
            <div className="error-message">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <button type="submit" className="run-button">
            <Play size={18} fill="currentColor" />
            Run Video
          </button>
        </form>

        <div className="supported-formats">
          <span>SUPPORTED FORMATS</span>
          <div>
            <span>YouTube</span>
            <span>MP4</span>
            <span>WebM</span>
            <span>OGG</span>
          </div>
        </div>
      </section>

      {/* Video Popup */}
      <Popup
        open={open}
        onClose={closePopup}
        width="1000px"
        className="video-popup"
        contentClassName="video-popup-content"
      >
        {video && (
          <div className="video-player">
            <div className="video-header">
              <div>
                <div className="video-header-icon">
                  <Video size={19} />
                </div>
                <div>
                  <h2>Now Playing</h2>
                  <span>VIDEO PLAYER</span>
                </div>
              </div>

              <button
                className="video-close"
                onClick={closePopup}
                aria-label="Close player"
              >
                <X size={20} />
              </button>
            </div>

            <div className="video-screen">
              {video.type === "youtube" ? (
                <iframe
                  key={video.url}
                  src={video.url}
                  title="Video Player"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              ) : (
                <video
                  key={video.url}
                  src={video.url}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                >
                  Your browser does not support video playback.
                </video>
              )}
            </div>

            <div className="video-footer">
              <div className="playing-indicator">
                <span />
                PLAYER READY
              </div>

              <button onClick={closePopup} className="done-button">
                Close Player
              </button>
            </div>
          </div>
        )}
      </Popup>
    </>
  );
}
