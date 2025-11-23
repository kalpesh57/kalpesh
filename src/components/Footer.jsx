import React from "react";

export default function Footer(){
  return (
    <footer className="footer">
      <div className="container">
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:12,flexWrap:"wrap"}}>
          <div>© {new Date().getFullYear()} Kalpesh Parmar • Software Developer</div>
          <div style={{display:"flex",gap:12}}>
            <a href="https://github.com" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="mailto:youremail@example.com">Email</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
