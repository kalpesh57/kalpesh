import React, { useEffect, useState } from "react";
import "./HeroSection.css";
import { motion } from "framer-motion";

export default function HeroSection() {
  const roles = ["Software Developer", "Full-Stack (React + Django)", "MySQL • REST APIs"];
  const [roleIndex, setRoleIndex] = useState(0);
  const [text, setText] = useState("");
  const [forward, setForward] = useState(true);
  const [charIdx, setCharIdx] = useState(0);

  useEffect(() => {
    const tick = () => {
      const role = roles[roleIndex];
      if (forward) {
        setCharIdx((ci) => {
          const n = ci + 1;
          setText(role.slice(0, n));
          if (n >= role.length) {
            setForward(false);
            setTimeout(() => setCharIdx((ci) => ci), 800);
          }
          return n;
        });
      } else {
        setCharIdx((ci) => {
          const n = ci - 1;
          setText(role.slice(0, Math.max(0, n)));
          if (n <= 0) {
            setForward(true);
            setRoleIndex((r) => (r + 1) % roles.length);
          }
          return n;
        });
      }
    };
    const id = setInterval(tick, 90);
    return () => clearInterval(id);
  }, [roleIndex, forward]);

  return (
    <section style={{ position: "relative", zIndex: 2 }} className="card">
      <div className="hero-grid">
        <div className="hero-left">
          <motion.h1 className="hero-title" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            Hi, I'm <span className="accent">Kalpesh</span>
          </motion.h1>

          <motion.h4 className="typing" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            {text} <span style={{ opacity: 0.8 }}>▌</span>
          </motion.h4>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
            I build full-stack web apps using React, Django & MySQL. I focus on clean UI and practical architecture.
          </motion.p>

          <motion.div style={{ marginTop: 12 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <a className="btn-custom btn-primary" href="/projects">See Projects</a>
            <a className="btn-custom btn-outline" href="/assets/kalpesh_cv.pdf" style={{ marginLeft: 12 }} download>Download CV</a>
          </motion.div>
        </div>

        <div className="hero-right">

          {/* ✔ Removed logo */}
          {/* ✔ Bigger 3D Profile Image */}
          <motion.img
            src="/src/assets/profile.jpg"
            alt="profile"
            className="hero-profile"
            style={{
              width: "220px",
              height: "220px",
              borderRadius: "50%",
              objectFit: "cover",
              boxShadow: "0 15px 40px rgba(0,0,0,0.35)",
            }}
            initial={{ scale: 0.9, rotateY: -15, opacity: 0 }}
            animate={{
              scale: 1,
              rotateY: 0,
              opacity: 1,
              y: [0, -10, 0], // floating effect
            }}
            transition={{
              duration: 1,
              delay: 0.1,
              y: {
                repeat: Infinity,
                repeatType: "mirror",
                duration: 3,
              },
            }}
          />

          <motion.div style={{ marginTop: 12, opacity: 0.85 }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            Software Developer — India
          </motion.div>
        </div>
      </div>
    </section>
  );
}
