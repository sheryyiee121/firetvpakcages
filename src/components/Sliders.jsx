"use client";
import React from 'react';
import posterNeon from '../assets/poster-neon.jpg';
import posterSpace from '../assets/poster-space.jpg';
import posterFantasy from '../assets/poster-fantasy.jpg';
import posterOcean from '../assets/poster-ocean.jpg';

const movieSlides = [
    posterNeon,
    posterSpace,
    posterFantasy,
    posterOcean,
    posterNeon,
    posterSpace,
    posterFantasy,
    posterOcean,
];

export default function Sliders() {
    return (
        <>
            <style>{`
        .sliders-section {
          width: 100%;
          background: #FFFFFF;
          padding: 60px 0 50px;
          overflow: hidden;
        }

        .slider-track-wrapper {
          width: 100%;
          overflow: hidden;
          position: relative;
          mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
          -webkit-mask-image: linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%);
        }

        .slider-track {
          display: flex;
          gap: 16px;
          width: max-content;
        }

        .slider-track.scroll-right {
          animation: scrollRight 35s linear infinite;
        }

        .slider-track.scroll-left {
          animation: scrollLeft 40s linear infinite;
        }

        .slider-track:hover {
          animation-play-state: paused;
        }

        @keyframes scrollRight {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes scrollLeft {
          0%   { transform: translateX(-50%); }
          100% { transform: translateX(0); }
        }

        .sport-card {
          flex-shrink: 0;
          width: 160px;
          height: 110px;
          border-radius: 16px;
          overflow: hidden;
          position: relative;
          background: #0B1220;
          border: 1px solid #DBEAFE;
          transition: transform 0.3s, box-shadow 0.3s;
          cursor: pointer;
        }

        .sport-card:hover {
          transform: scale(1.06);
          box-shadow: 0 0 20px rgba(37,99,235,0.35);
          border-color: #2563EB;
        }

        .sport-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .sport-card .card-label {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          padding: 6px 8px;
          font-size: 10px;
          font-weight: 800;
          letter-spacing: 0.8px;
          color: #FFFFFF;
          background: linear-gradient(transparent, rgba(0,0,0,0.85));
          text-align: center;
        }

        .vod-heading {
          text-align: center;
          padding: 40px 24px 30px;
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-size: clamp(22px, 3vw, 32px);
          font-weight: 900;
          color: #0A2540;
          letter-spacing: 0.5px;
        }

        .vod-heading span {
          color: #2563EB;
        }

        .movie-card {
          flex-shrink: 0;
          width: 170px;
          height: 250px;
          border-radius: 20px;
          overflow: hidden;
          position: relative;
          background: #0B1220;
          border: 1px solid #DBEAFE;
          transition: transform 0.35s, box-shadow 0.35s;
          cursor: pointer;
        }

        .movie-card:hover {
          transform: scale(1.07);
          box-shadow: 0 8px 30px rgba(37,99,235,0.3);
          border-color: #2563EB;
        }

        .movie-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        @media (max-width: 640px) {
          .sport-card { width: 130px; height: 90px; }
          .movie-card { width: 140px; height: 210px; }
        }
      `}</style>
            <section className="sliders-section" aria-label="Premium Firestick Packages and IPTV Subscriptions">

                <div className="slider-track-wrapper">
                    <div className="slider-track scroll-right">
                        {[...movieSlides, ...movieSlides, ...movieSlides, ...movieSlides].map((src, i) => (
                            <div key={i} className="movie-card">
                                <img src={src} alt="" loading="lazy" decoding="async" />
                            </div>
                        ))}
                    </div>
                </div>
                <h2 className="vod-heading">
                    <span>Movies and series</span> for compatible devices <br />
                    <span style={{ fontSize: '15px', color: '#64748B', fontWeight: 'normal', display: 'block', marginTop: '10px' }}>
                        Content availability depends on your plan, app and location.
                    </span>
                </h2>
                <div className="slider-track-wrapper">
                    <div className="slider-track scroll-left">
                        {[...movieSlides, ...movieSlides, ...movieSlides, ...movieSlides].map((src, i) => (
                            <div key={i} className="movie-card">
                                <img src={src} alt="" loading="lazy" decoding="async" />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </>
    );
}
