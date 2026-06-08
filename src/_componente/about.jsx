import FotoM from "../assets/Gotham.jpg";
import Fotom from "../assets/Cofidencial.png";
import { Terminal, ShieldCheck, Crosshair, MapPin } from "lucide-react";
import { WhatsappLogo } from "@phosphor-icons/react";

export function About() {
    return (
        <section className="bg-[#0b0c10] text-[#c5c6c7] py-16">
            <div className="container px-4 mx-auto">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">


                    <div className="relative">
                        <div className="relative w-full h-[400px] rounded-3xl overflow-hidden border border-[#1f2833]">
                            <img
                                src={FotoM}
                                alt="Terminal de Investigação"
                                className="w-full h-full object-cover hover:scale-105 duration-500"
                            />
                        </div>



                    </div>


                    <div className="space-y-6 mt-10 lg:mt-0">


                        <div className="flex items-center gap-2 text-[#f1c40f]">
                            <Terminal className="w-6 h-6" />
                            <h2 className="text-4xl font-bold tracking-wider font-mono">SISTEMA_SOBRE</h2>
                        </div>

                        <p className="text-gray-400 leading-relaxed">
                            Operando a partir das camadas criptografadas da rede de Gotham, nossa agência combina
                            vigilância de campo com inteligência cibernética avançada. Não buscamos apenas dados;
                            reconstruímos a verdade a partir do caos digital através de protocolos implacáveis.
                        </p>

                        <ul className="space-y-4 font-mono text-sm">
                            <li className="flex items-center gap-3">
                                <Crosshair className="text-[#f1c40f] w-5 h-5" />
                                <span>[STATUS] Operações ativas 24/7 nas sombras.</span>
                            </li>

                            <li className="flex items-center gap-3">
                                <ShieldCheck className="text-[#f1c40f] w-5 h-5" />
                                <span>[CRIPTOGRAFIA] Anonimato total e sigilo absoluto contratual.</span>
                            </li>

                            <li className="flex items-center gap-3">
                                <Terminal className="text-[#f1c40f] w-5 h-5" />
                                <span>[METODOLOGIA] Perícia digital baseada em inteligência tática.</span>
                            </li>
                        </ul>


                        <div className="flex flex-wrap gap-4 pt-4">
                            <a target='_blank'
                                href={'https://wa.me/556799998888?text=Vim pelo site e gostaria de mais informações.'}
                                className="bg-[#f1c40f] hover:bg-[#d4ac0d] text-black font-bold flex items-center justify-center w-fit gap-2 px-6 py-3 rounded-md transition-colors"
                            >
                                <WhatsappLogo className="w-5 h-5 weight='bold'" />
                                Contato via WhatsApp
                            </a>

                            <a target='_blank'
                                href="https://www.google.com/maps/place/GOTHAM+CITY/@-22.6673235,-43.2523872,17.79z/data=!4m6!3m5!1s0x997500720af38f:0x4c6bceb98d892abb!8m2!3d-22.6677628!4d-43.2505529!16s%2Fg%2F11xyxfb1yd?entry=ttu&g_ep=EgoyMDI2MDUxMy4wIKXMDSoASAFQAw%3D%3D"
                                className="border border-gray-600 hover:border-[#f1c40f] text-gray-300 hover:text-[#f1c40f] flex items-center justify-center w-fit gap-2 px-6 py-3 rounded-md transition-all"
                            >
                                <MapPin className="w-5 h-5" />
                                Base de Operações
                            </a>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
}