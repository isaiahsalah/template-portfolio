import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, CodeSquare, Menu, SquareDashed, SquareDashedBottomCode } from "lucide-react";
import { Button } from "@/components/ui/button";



const sections = [
    { name: "Home", href: "#hero" },
    { name: "About", href: "#about" },
    { name: "Proyects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
];

const menuVariants = {
    hidden: { x: "100%" },
    visible: { x: 0 },
    exit: { x: "100%" }
};

const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 }
};

const Header: React.FC = () => {
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [menuOpen]);

    return (
        <header
            className={`fixed w-full top-0 left-0 z-50 transition-colors duration-300 ${scrolled
                ? "bg-foreground/75 shadow-lg backdrop-blur"
                : "bg-transparent"
                }`}
        >
            <nav className="max-w-6xl mx-auto flex items-center justify-between px-4 md:px-8 py-2 md:py-4">
                {/* Logo */}
                <div className={`flex items-center   gap-2 transition-colors 
                    ${scrolled
                        ? "text-secondary-foreground  "
                        : "text-primary  "
                    }`}>
                    <div>

                    </div>
                    <SquareDashedBottomCode />
                    <span className="font-bold text-lg ">Natalia</span>
                </div>

                {/* Desktop nav */}
                <ul className="hidden md:flex gap-6 font-medium text-secondary">
                    {sections.map((section) => (
                        <li key={section.href}>
                            <a
                                href={section.href}
                                className={`transition-colors font-semibold ${scrolled
                                    ? "text-secondary-foreground hover:text-black"
                                    : "text-primary hover:text-secondary"
                                    }`}
                            >
                                {section.name}
                            </a>
                        </li>
                    ))}
                </ul>

                {/* Desktop botón */}
                <Button


                    className={`hidden md:inline-block ml-4 px-5 py-2 rounded-lg font-semibold transition ${scrolled
                        ? "bg-secondary-foreground text-foreground hover:bg-black "
                        : "bg-primary text-secondary-foreground hover:bg-accent  "
                        } shadow`}
                >
                    <a href="#contact">
                        Contacto
                    </a>

                </Button>

                {/* Mobile menú button */}
                <button
                    className="md:hidden ml-auto text-2xl p-2 rounded transition-colors"
                    aria-label="Abrir menú"
                    onClick={() => setMenuOpen(true)}
                >
                    <Menu />
                </button>

                {/* Mobile menú con Motion */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            className="fixed inset-0 z-50 flex"
                            initial="hidden"
                            animate="visible"
                            exit="exit"
                        >
                            {/* Fondo blureado, cierra al hacer click */}
                            <motion.div
                                className="absolute inset-0 flex-1  bg-black/50 backdrop-blur"
                                variants={backdropVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                transition={{ duration: 0.25 }}
                                onClick={() => setMenuOpen(false)}
                                aria-label="Cerrar menú"
                                tabIndex={-1}
                            />

                            {/* Menú lateral animado */}
                            <motion.div
                                className="ml-auto z-100 w-3/4 sm:w-2/5 bg-[oklch(0.97_0.05_340)] h-full flex flex-col px-6 py-6"
                                variants={menuVariants}
                                initial="hidden"
                                animate="visible"
                                exit="exit"
                                transition={{ type: "spring", stiffness: 350, damping: 30 }}
                            >
                                <button
                                    className="self-end mb-8 text-3xl p-2"
                                    aria-label="Cerrar menú"
                                    onClick={() => setMenuOpen(false)}
                                >
                                    <svg width={28} height={28} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                        <path d="M6 6l12 12M6 18L18 6" />
                                    </svg>
                                </button>
                                <ul className="flex flex-col gap-6 font-semibold">
                                    {sections.map((section) => (
                                        <li key={section.href}>
                                            <a
                                                href={section.href}
                                                className="text-black hover:text-primary text-lg"
                                                onClick={() => setMenuOpen(false)}
                                            >
                                                {section.name}
                                            </a>
                                        </li>
                                    ))}
                                    <li>
                                        <a
                                            href="#contact"
                                            className="block mt-6 px-5 py-2 rounded-lg font-semibold bg-black text-[oklch(0.97_0.05_340)] shadow hover:bg-primary hover:text-black transition"
                                            onClick={() => setMenuOpen(false)}
                                        >
                                            Contacto
                                        </a>
                                    </li>
                                </ul>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>
        </header>
    );
};

export default Header;