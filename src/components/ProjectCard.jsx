import React from "react";
import { motion } from "framer-motion";

export default function ProjectCard({ project }){
  return (
    <motion.div whileHover={{y:-8}} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} transition={{duration:0.4}}>
      <div style={{padding:14,borderRadius:12,background:"rgba(255,255,255,0.02)"}}>
        <h5 style={{margin:0}}>{project.title}</h5>
        <p style={{opacity:0.9}}>{project.description}</p>
        <div style={{marginTop:8}}>
          {project.tech?.map((t,i)=>(<span key={i} style={{display:"inline-block",marginRight:8,marginBottom:8,padding:"6px 10px",borderRadius:999,background:"rgba(0,0,0,0.06)",fontWeight:700,fontSize:13}}>{t}</span>))}
        </div>
        <div style={{marginTop:10}}>
          <a href={project.github||"#"} className="btn-custom btn-outline" style={{marginRight:8}} target="_blank" rel="noreferrer">GitHub</a>
          <a href={project.live||"#"} className="btn-custom btn-primary" target="_blank" rel="noreferrer">Live</a>
        </div>
      </div>
    </motion.div>
  );
}
