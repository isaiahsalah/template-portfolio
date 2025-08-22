import React from "react";
import {
    Github,
    Linkedin,
    Twitter,
    Instagram,
    Phone,
    Mail
} from "lucide-react";
import { Button } from "@/components/ui/button";
// Reemplaza estos links por tus enlaces reales
const socials = [
    { name: "GitHub", url: "https://github.com/isaiahsalah", icon: Github },
    { name: "LinkedIn", url: "https://linkedin.com/in/isaiahsalah", icon: Linkedin },
    { name: "Twitter", url: "https://twitter.com/isaiahsalah", icon: Twitter },
    { name: "Instagram", url: "https://instagram.com/isaiahsalah", icon: Instagram },
    { name: "Email", url: "mailto:tuemail@ejemplo.com", icon: Mail },
];
const whatsappNumber = "5491123456789"; // Reemplaza por tu número real en formato internacional sin signos

const Contact = () => {
    return (

        <section
            id="contact"
            className="relative w-full min-h-[80vh] flex items-center justify-center"

        >
            <div className="absolute inset-0 " />
            <div className="relative flex flex-col gap-4 z-10 max-w-2xl mx-auto w-full px-4 py-10  items-center text-center ">

                <h2 className="font-bold text-accent text-3xl md:text-5xl ">Ponete en contacto</h2>
                <p className=" text-xs md:text-sm   font-mono text-secondary">
                    En resumen, soy un apasionado por la tecnología que se divierte construyendo cosas en línea.
                    Si querés un desarrollador que sea eficiente, amigable y tenga ganas de aprender más allá de lo enseñado, ¡acá estoy!
                </p>
                <div className="flex gap-5 justify-center items-center mb-2">
                    {socials.map((s) => (
                        <a
                            key={s.name}
                            href={s.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={s.name}

                            className="text-secondary fill hover:text-white text-3xl transition"
                        >
                            <s.icon className="fill-primary/80" />
                        </a>
                    ))}
                    <a
                        href={`https://wa.me/${whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        className="text-secondary fill hover:text-white text-3xl transition"
                    >
                        <Phone className="fill-primary/80" />
                    </a>
                </div>
                <Button
                    onClick={() => window.open(`https://wa.me/${whatsappNumber}`, "_blank")}
                    className="w-50"
                >
                    Decí hola
                </Button>

            </div>
        </section>
    )
}

export default Contact