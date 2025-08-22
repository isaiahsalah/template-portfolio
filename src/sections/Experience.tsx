












import React, { useEffect, useRef, useState } from 'react'


// Ejemplo de datos de experiencia laboral
const experiences = [
    {
        img: "https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg",
        title: "Frontend Developer",
        company: "Tech Solutions",
        location: "Madrid, España",
        dateRange: "Mar 2020 - Ago 2023",
        summary:
            "Desarrollé interfaces web usando React y Tailwind. Colaboré con UX/UI y migré proyectos a TypeScript.",
        tags: ["React", "Tailwind", "TypeScript"],
    },
    {
        img: "https://images.pexels.com/photos/358457/pexels-photo-358457.jpeg",
        title: "UI Designer",
        company: "DesignHub",
        location: "Valencia, España",
        dateRange: "Ene 2018 - Feb 2020",
        summary:
            "Diseñé sistemas de diseño escalables y prototipos interactivos para portales web mobile-first.",
        tags: ["UI", "Figma", "Mobile-first"],
    },
    {
        img: "https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg",
        title: "Fullstack Developer",
        company: "InnovateX",
        location: "Barcelona, España",
        dateRange: "Jul 2016 - Dic 2017",
        summary:
            "Implementé APIs REST con Node.js y React, y gestioné despliegues en Vercel y Netlify.",
        tags: ["Node.js", "React", "APIs"],
    },
    {
        img: "https://images.pexels.com/photos/358457/pexels-photo-358457.jpeg",
        title: "UI Designer",
        company: "DesignHub",
        location: "Valencia, España",
        dateRange: "Ene 2018 - Feb 2020",
        summary:
            "Diseñé sistemas de diseño escalables y prototipos interactivos para portales web mobile-first.",
        tags: ["UI", "Figma", "Mobile-first"],
    },
    {
        img: "https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg",
        title: "Fullstack Developer",
        company: "InnovateX",
        location: "Barcelona, España",
        dateRange: "Jul 2016 - Dic 2017",
        summary:
            "Implementé APIs REST con Node.js y React, y gestioné despliegues en Vercel y Netlify.",
        tags: ["Node.js", "React", "APIs"],
    },
    {
        img: "https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg",
        title: "Fullstack Developer",
        company: "InnovateX",
        location: "Barcelona, España",
        dateRange: "Jul 2016 - Dic 2017",
        summary:
            "Implementé APIs REST con Node.js y React, y gestioné despliegues en Vercel y Netlify.",
        tags: ["Node.js", "React", "APIs"],
    },
    {
        img: "https://images.pexels.com/photos/256381/pexels-photo-256381.jpeg",
        title: "Fullstack Developer",
        company: "InnovateX",
        location: "Barcelona, España",
        dateRange: "Jul 2016 - Dic 2017",
        summary:
            "Implementé APIs REST con Node.js y React, y gestioné despliegues en Vercel y Netlify.",
        tags: ["Node.js", "React", "APIs"],
    },
];


const Experience = () => {

    // Referencia al card principal
    const mainCardRef = useRef<HTMLDivElement>(null);
    // Estado para guardar la altura
    const [mainHeight, setMainHeight] = useState<number | undefined>(undefined);

    // Actualiza la altura del contenedor de experiencias secundarias
    useEffect(() => {
        if (mainCardRef.current) {
            setMainHeight(mainCardRef.current.offsetHeight);
        }
    }, []);

    // Actualiza la altura si la ventana cambia de tamaño
    useEffect(() => {
        const handleResize = () => {
            if (mainCardRef.current) {
                setMainHeight(mainCardRef.current.offsetHeight);
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <section className="flex flex-col justify-center w-full max-w-6xl mx-auto min-h-dvh p-4 md:p-8">
            <h2 className="text-2xl md:text-4xl font-bold mb-6">Experiencia Laboral</h2>
            <div className="flex flex-col md:flex-row gap-8">
                {/* Experiencia principal */}
                <div className="flex-1 flex flex-col gap-4 h-full">
                    <div
                        ref={mainCardRef}
                        className="bg-primary/10 rounded-lg shadow-md p-4 flex flex-col gap-2"
                    >
                        <div className="w-full aspect-[4/3] rounded-lg flex items-center justify-center mb-3 overflow-hidden">
                            <img
                                src={experiences[0].img}
                                alt={experiences[0].title}
                                className="w-full h-full object-cover rounded-lg"
                            />
                        </div>
                        <span className="text-xs text-muted-foreground">
                            {experiences[0].company} • {experiences[0].location} • {experiences[0].dateRange}
                        </span>
                        <h3 className="font-bold text-lg mb-1">{experiences[0].title}</h3>
                        <p className="text-sm text-muted mb-2">{experiences[0].summary}</p>
                        <div className="flex flex-wrap gap-2">
                            {experiences[0].tags.map((tag, i) => (
                                <span
                                    key={i}
                                    className="bg-primary/10 text-secondary px-2 py-1 rounded text-xs font-medium"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </div>
                </div>
                {/* Otras experiencias */}
                <div
                    className="flex-1 flex flex-col gap-4 md:justify-start overflow-y-auto pr-2"
                    style={{
                        maxHeight: mainHeight ? `${mainHeight}px` : 'auto',
                    }}
                >
                    {experiences.slice(1).map((exp, i) => (
                        <div
                            key={i}
                            className="bg-primary/10 rounded-lg shadow p-3 flex gap-3 items-center min-w-0"
                        >
                            <div className="w-20 h-20 bg-gray-200 rounded flex items-center justify-center overflow-hidden">
                                <img
                                    src={exp.img}
                                    alt={exp.title}
                                    className="w-full h-full object-cover rounded"
                                />
                            </div>
                            <div className="flex-1 flex flex-col min-w-0">
                                <span className="text-xs text-muted">
                                    {exp.company} • {exp.location}
                                </span>
                                <h4 className="font-semibold text-base">{exp.title}</h4>
                                <span className="text-xs text-muted">{exp.dateRange}</span>
                                <p className="text-xs text-muted mt-1">{exp.summary}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default Experience