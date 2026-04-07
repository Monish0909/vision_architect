"use client";

import { useRef, useState } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Image as DreiImage, Html } from '@react-three/drei';
import { easing } from 'maath';

export default function ProjectMesh({ project, index, onSelect }) {
  const groupRef = useRef();
  const imageRef = useRef();
  const [hovered, setHovered] = useState(false);
  const { viewport } = useThree();
  
  // Powerhouse Asymmetric Layout Math
  // Projects alternate left and right
  const isLeft = index % 2 === 0;
  const xOffset = isLeft ? -viewport.width * 0.22 : viewport.width * 0.22;
  
  // Staggered Y starting position downwards to create the masonry vertical gap
  const ySpacing = viewport.height * 0.7;
  const initialY = -(index * ySpacing) - (isLeft ? 0 : ySpacing * 0.5);
  
  // Parallax speed varies per column to create differential depth mapping
  const parallaxSpeed = isLeft ? 1.05 : 1.25;

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    // 1. Calculate the raw scroll fraction mapped to the 3D viewport dimensions
    const scrollY = window.scrollY || 0;
    // How many logical 'webgl viewports' have we scrolled?
    const scrollRatio = scrollY / window.innerHeight;
    
    // The target Y pushes the mesh UP as the user scrolls down, mimicking natural physics
    // We add a slight parallax multiplier uniquely per column
    const targetY = initialY + (scrollRatio * viewport.height * parallaxSpeed);
    
    // Smooth deceleration using maath for true Awwwards weighty physics
    easing.dampC(groupRef.current.position, [xOffset, targetY, 0], 0.35, delta);
    
    // 2. Animate the material inside the mesh on hover
    if (imageRef.current && imageRef.current.material) {
      // Zoom the image texture inward and decrease grayscale on hover
      easing.damp(imageRef.current.material, 'zoom', hovered ? 1.15 : 1, 0.4, delta);
      easing.damp(imageRef.current.material, 'grayscale', hovered ? 0 : 0.3, 0.4, delta);
    }
  });

  return (
    <group 
      ref={groupRef} 
      position={[xOffset, initialY, 0]}
    >
      <DreiImage
        ref={imageRef}
        url={project.image}
        transparent
        toneMapped={false}
        scale={[viewport.width * 0.35, viewport.height * 0.6, 1]} 
        onPointerOver={(e) => { 
          e.stopPropagation(); 
          document.body.style.cursor = 'pointer';
          setHovered(true); 
        }}
        onPointerOut={(e) => { 
          e.stopPropagation(); 
          document.body.style.cursor = 'auto';
          setHovered(false); 
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(project);
        }}
      />
      
      {/* High-Contrast Hover Reveal Typography */}
      <Html position={[0, -viewport.height * 0.32, 0]} center zIndexRange={[100, 0]}>
         <div 
           className="transition-all duration-700 pointer-events-none flex flex-col items-center justify-center transform"
           style={{ 
             opacity: hovered ? 1 : 0, 
             transform: hovered ? 'translateY(0)' : 'translateY(-10px)'
           }}
         >
            <h3 className="font-playfair text-3xl whitespace-nowrap text-black drop-shadow-lg">{project.title}</h3>
            <span className="text-xs uppercase tracking-widest font-inter font-medium text-black/70 mt-1">
              View Project
            </span>
         </div>
      </Html>
    </group>
  );
}
