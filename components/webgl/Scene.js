"use client";

import { Suspense } from 'react';
import ProjectMesh from './ProjectMesh';

export default function Scene({ projects, onSelectProject }) {
  return (
    <Suspense fallback={null}>
      {projects.map((project, index) => (
        <ProjectMesh 
          key={project.id} 
          project={project} 
          index={index} 
          onSelect={onSelectProject}
        />
      ))}
    </Suspense>
  );
}
