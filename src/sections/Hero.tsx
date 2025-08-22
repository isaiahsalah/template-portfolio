import { Button } from '@/components/ui/button';
import React from 'react'
import { GitBranch, TypeIcon, HammerIcon, Check, CheckCheck } from 'lucide-react';


const skills = [
    { name: "React", icon: <TypeIcon /> },
    { name: "TypeScript", icon: <TypeIcon /> },
    { name: "Tailwind", icon: <TypeIcon /> },
    { name: "GitHub", icon: <GitBranch /> },
    { name: "Vite", icon: <HammerIcon /> },
];


const Hero = () => {
    return (
        <section className="relative  flex  h-dvh ">
            {/* Fondo mapa mundial (simulado con opacidad) */}
            <div className="absolute inset-0 pointer-events-none  ">
                <img
                    src="https://images.pexels.com/photos/7634559/pexels-photo-7634559.jpeg"
                    alt="World map background"
                    className="w-full h-full object-cover opacity-10"
                />
            </div>
            <div className="relative mt-15 p-4 md:p-8 gap-10 md:gap-16  w-full max-w-6xl mx-auto flex flex-col md:flex-row items-center ">
                {/* Texto principal */}
                <div className="flex-1 flex flex-col max-w-xl gap-4 z-10">
                    <h1 className="text-3xl md:text-5xl font-bold  leading-tight">
                        Discover the World's <span className="text-primary">Hidden Wonders</span>
                    </h1>
                    <p className=" text-xs md:text-sm  text-muted">
                        Find the hidden marvels and travel gems that go far beyond the obvious. From remote cities to untouched destinations, explore unique places that surprise by more than their looks.
                    </p>
                    <p className=" text-xs md:text-sm  text-muted">
                        Find the hidden marvels and travel gems that go far beyond the obvious. From remote cities to untouched destinations, explore unique places that surprise by more than their looks.
                    </p>
                    <div className="flex flex-wrap gap-4 w-full text-xs md:text-sm text-primary">
                        {skills.map((skill) => (
                            <div key={skill.name} className="flex">
                                <CheckCheck />{skill.name}
                            </div>
                        ))}
                    </div>
                    <Button className='w-fit'>
                        Discover Site
                    </Button>
                </div>
                {/* Imágenes tipo grid */}
                <div className="flex-1 grid grid-cols-2 grid-rows-2 gap-6 md:gap-8 w-full max-w-xl z-10">
                    <div className="col-span-2 row-span-1">
                        <ImagePlaceholder />
                    </div>
                    <div>
                        <ImagePlaceholder />
                    </div>
                    <div>
                        <ImagePlaceholder />
                    </div>
                </div>
            </div>
        </section>
    )
}

export default Hero



const ImagePlaceholder = () => (
    <div className="flex items-center justify-center bg-gray-200 rounded-lg border border-gray-300 w-full h-40 md:h-56">
        <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="M4 16l4-4a3 3 0 014 0l4 4" />
            <circle cx="9" cy="9" r="2" />
        </svg>
    </div>
);