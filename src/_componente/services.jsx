import React from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { Monitor, Zap, Smartphone, ShieldCheck, ChevronLeft, ChevronRight } from "lucide-react";

export function Services() {

    const [emblaRef, emblaApi] = useEmblaCarousel({ 
        loop: true, 
        align: 'start',
        slidesToScroll: 1,
        containScroll: "trimSnaps" 
    });

    const scrollPrev = () => emblaApi && emblaApi.scrollPrev();
    const scrollNext = () => emblaApi && emblaApi.scrollNext();

    const services = [
        { title: "PERÍCIA & INTELIGÊNCIA DIGITAL", icon: <Monitor />, desc: "Varredura completa de rastros na internet, recuperação de dados apagados e monitoramento de atividades cibernéticas suspeitas com total sigilo." },
        { title: "VIGILÂNCIA EM TEMPO REAL", icon: <Zap />, desc: "Monitoramento tático de campo, rastreamento de ativos e coleta rápida de evidências fotográficas e em vídeo para respostas imediatas." },
        { title: "LOCALIZAÇÃO E ANÁLISE", icon: <Smartphone />, desc: "nvestigação de antecedentes, localização de pessoas desaparecidas ou devedores, e levantamento de perfis comportamentais detalhados." },
        { title: "Segurança de Gotham", icon: <ShieldCheck />, desc: "Protocolos de proteção de dados inspirados na vigilância." },
        { title: "RESPOSTA RÁPIDA & CONTRA-ESPIONAGEM", icon: <Zap />, desc: "Varreduras urgentes contra escutas, identificação de vazamento de informações e intervenção tática imediata para neutralizar ameaças à sua privacidade." }
    ];

    return (
        <section className="bg-[#0A0A0A] text-white py-24 overflow-hidden">
            <div className="container px-4 mx-auto">
                
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div className="space-y-4">
                        <h2 className="text-4xl font-bold">Nossos <span className="text-yellow-400">Serviços</span></h2>
                        <p className="text-gray-400 max-w-xl">
                            Protocolos de investigação avançada e inteligência tática para o mundo real.
                        </p>
                    </div>

                    <div className="flex gap-4">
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
                        {services.map((item, index) => (
                            <div 
                                key={index} 
                                className="relative flex-[0_0_100%] min-w-0 md:flex-[0_0_50%] lg:flex-[0_0_33.33%] px-3"
                            >
                                <div className="bg-[#111] p-8 rounded-2xl border border-white/5 hover:border-yellow-400/50 transition-all group h-full flex flex-col">
                                    
                                    
                                    <div className="bg-black w-fit p-4 rounded-xl mb-6 group-hover:scale-110 duration-300 text-yellow-400 border border-yellow-400/20">
                                        {React.cloneElement(item.icon, { size: 30 })}
                                    </div>

                                    <h3 className="text-xl font-bold mb-4 uppercase tracking-wider text-gray-100">
                                        {item.title}
                                    </h3>
                                    
                                    <p className="text-gray-500 leading-relaxed text-sm">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
}