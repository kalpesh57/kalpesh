import React, { useEffect, useState } from "react";
import ProjectCard from "../components/ProjectCard";

export default function ProjectsSection(){
  const [projects,setProjects] = useState([]);

  useEffect(()=>{
    // local JSON file import - simpler: create src/data/projects.json and import it
    fetch('/src/data/projects.json').then(r=>r.json()).then(setProjects).catch(()=> {
      setProjects([
        {id:1,title:"eLibrary (Full-stack)", description:"React + Django + MySQL. Search, issue system", tech:["React","Django","MySQL"], github:"#", live:"#"},
        {id:2,title:"Portfolio Starter", description:"React portfolio with animations", tech:["React","Bootstrap","Framer Motion"], github:"#", live:"#"}
      ]);
    });
  },[]);

  return (
    <section className="card">
      <h3>Projects</h3>
      <div className="projects-grid" style={{marginTop:12}}>
        {projects.map(p=> <ProjectCard key={p.id} project={p} />)}
      </div>
    </section>
  );
}
