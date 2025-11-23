import React from "react";

export default function Logo({ size = 56, src = "/src/assets/logo.png" }) {
  return (
    <img
        src={src}
        alt="KP Logo"
        style={{
            width: size,
            height: size,
            objectFit: "cover",
            borderRadius: "50%",
            border: "3px solid #f5c542",
            animation: "goldenPulse 2s ease-in-out infinite",
        }}
    />

  );
}
