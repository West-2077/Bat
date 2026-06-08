import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import Foto1 from "../assets/Batman.jpg"
import Foto2 from "../assets/cat.jpg"
import Foto3 from "../assets/GCPD2.png"
import Foto4 from "../assets/Moeda.webp"

export function Testimonials() {

    const [emblaRef, emblaApi] = useEmblaCarousel({
        loop: true,
        align: 'center',
        slidesToScroll: 1,
        containScroll: "trimSnaps"
    });

    const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
    const scrollNext = () => emblaApi && emblaApi.scrollNext();

    const testimonials = [
        {
            name: "Bruce Wayne",
            role: "CEO na Wayne Enterprises",
            desc: "Eficiência cirúrgica. A agência redefiniu nossos protocolos de segurança interna e varredura de dados com uma discrição que pouquíssimas empresas no mundo conseguem entregar.",
            image: Foto1
        },
        {
            name: "Selina Kyle",
            role: "Especialista em Segurança Privada",
            desc: "Eles sabem exatamente como se mover pelas sombras. A velocidade na coleta de evidências e o rastreamento tático de campo são impecáveis. Nem eu conseguiria fazer melhor.",
            image: Foto2
        },
        {
            name: "Harvey Dent",
            role: "Promotor de Justiça",
            desc: "Existem duas faces em cada caso: a que tentam nos contar e a verdade absoluta. Esta agência entrega as provas incontestáveis que eu preciso para garantir a justiça no tribunal.",
            image: Foto4
        },
        {
            name: "James Gordon",
            role: "Comissário no GCPD",
            desc: "Quando os canais oficiais não são suficientes, a perícia digital e o sigilo deles resolvem o problema. Entendem o que é trabalhar sob pressão e entregar resultados reais.",
            image: Foto3
        }
    ];

    return (
        <section className="bg-[#0A0A0B] text-white py-24 overflow-hidden border-t border-white/5">
            <div className="container px-4 mx-auto">

                <div className="flex flex-col items-center mb-16 gap-6">
                    <h2 className="text-4xl font-bold text-center">
                        Depoimentos <span className="text-yellow-400">Táticos</span>
                    </h2>

                    <div className="flex gap-4">
                        {/* Botões*/}
                        <button onClick={scrollPrev} className="p-3 rounded-full border border-white/10 hover:bg-yellow-400 hover:text-black transition-all active:scale-90">
                            <ChevronLeft />
                        </button>
                        <button onClick={scrollNext} className="p-3 rounded-full border border-white/10 hover:bg-yellow-400 hover:text-black transition-all active:scale-90">
                            <ChevronRight />
                        </button>
                    </div>
                </div>

                <div className="overflow-hidden cursor-grab active:cursor-grabbing" ref={emblaRef}>
                    <div className="flex">
                        {testimonials.map((item, index) => (
                            <div key={index} className="relative flex-[0_0_100%] min-w-0 px-3">

                                <div className="bg-[#111] p-10 md:p-16 rounded-3xl border border-white/5 hover:border-yellow-400/30 transition-all group h-full w-full flex flex-col items-center text-center relative overflow-hidden">

                                    <Quote className="absolute top-10 right-10 w-24 h-24 text-white/5 -rotate-12" />

                                    <div className="mb-8 group-hover:scale-105 duration-500 relative">
                                        <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-yellow-400/20 shadow-[0_0_20px_rgba(253,224,71,0.1)]">
                                            <img
                                                src={item.image}
                                                alt={item.name}
                                                className="w-full h-full object-cover"
                                            />
                                        </div>
                                    </div>

                                    <p className="text-gray-300 leading-relaxed text-xl md:text-2xl italic mb-10 max-w-4xl relative z-10">
                                        "{item.desc}"
                                    </p>

                                    <div>
                                        <h3 className="text-2xl font-bold uppercase tracking-[0.2em] text-yellow-400">
                                            {item.name}
                                        </h3>
                                        <p className="text-gray-500 text-sm mt-2 font-medium">
                                            {item.role}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}