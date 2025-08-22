import React from 'react'

import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel"

const projects = [
    {
        img: "https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg",
        title: "E-commerce Platform",
        tech: "React, Node.js, MongoDB",
        desc: "Desarrollo de una plataforma completa de e-commerce con pasarela de pagos, gestión de inventarios y panel de administración.",
    },
    {
        img: "https://images.pexels.com/photos/574071/pexels-photo-574071.jpeg",
        title: "Company Dashboard",
        tech: "Next.js, Tailwind, PostgreSQL",
        desc: "Diseño e implementación de un dashboard empresarial en tiempo real para visualizar métricas clave de producción y ventas.",
    },
    {
        img: "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg",
        title: "Travel Booking App",
        tech: "React Native, Firebase",
        desc: "Aplicación móvil para reservas de viajes con autenticación de usuarios, notificaciones push y sincronización en tiempo real.",
    },
    {
        img: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
        title: "Portfolio Website",
        tech: "Next.js, Tailwind, Vercel",
        desc: "Desarrollo de un sitio personal con enfoque minimalista, optimizado para SEO y con animaciones fluidas.",
    },
];

const Proyects = () => {


    return (
        <section className="w-full mx-auto  ">
            <div className='flex flex-col gap-2 p-4 md:p-8 '>
                <h2 className="text-2xl md:text-4xl font-bold text-center">
                    My <span className="text-primary">Projects</span>
                </h2>
                <div className='text-xs md:text-sm text-muted text-center'>
                    A showcase of projects highlighting my skills in creating innovative and practical solutions.                </div>
            </div>


            <div className="relative  mx-auto   ">
                <Carousel
                >
                    {/* Botones solo visibles en PC */}
                    <CarouselContent className="flex   lg:justify-center   m-0 p-0  ">
                        {projects.map((project, idx) => (
                            <CarouselItem
                                key={idx}
                                className={`m-0 p-4 md:max-w-80
                                ${idx === 0 ? "md:ml-4" : ""}
                                ${idx === projects.length - 1 ? "md:mr-4" : ""}
                                `}
                            >
                                <div className="flex flex-col rounded-lg bg-primary/10 shadow-md overflow-hidden h-full">
                                    <img
                                        src={project.img}
                                        alt={project.title}
                                        className="h-40 w-full object-cover"
                                    />
                                    <div className="p-4 flex flex-col flex-1">
                                        <div className="flex flex-col mb-2">
                                            <span className="font-semibold text-lg">{project.title}</span>
                                            <span className="text-sm text-primary font-semibold">{project.tech}</span>
                                        </div>
                                        <p className="text-muted text-sm flex-1">{project.desc}</p>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <div className="flex md:hidden relative  w-fit rounded-2xl  bg-primary m-auto">
                        <CarouselPrevious className='m-0 p-0 h-6 text-secondary-foreground bg-transparent border-none static  translate-none' />
                        <CarouselNext className='m-0 p-0 h-6 text-secondary-foreground bg-transparent border-none static translate-none' />
                    </div>

                </Carousel>
            </div>
        </section>
    )
}

export default Proyects