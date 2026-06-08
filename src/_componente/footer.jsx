import { FacebookLogoIcon, InstagramLogoIcon, YoutubeLogoIcon, WhatsappLogoIcon } from "@phosphor-icons/react";

export function Footer() {
    return (
        <section className="bg-[#050505] py-16 text-white border-t border-yellow-400/20">
            <div className='container mx-auto px-4'>

                <div>
                    <footer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 mt-5">


                        <div className="flex flex-col items-start">
                            <h3 className="text-2xl font-semibold mb-3">G.C.I.A.</h3>


                            <p className="text-gray-400 text-sm leading-relaxed mb-6">
                                <strong className="text-[#f1c40f] font-bold">[ACESSO RESTRITO]</strong> Agência privada de inteligência tática, perícia digital e operações de campo. Informações criptografadas sob o protocolo de segurança máxima de Gotham.
                            </p>


                            <a target='_blank'
                                href={'https://wa.me/556799998888?text=Vim pelo site e gostaria de mais informações.'}
                                className="bg-[#f1c40f] hover:bg-[#d4ac0d] text-black font-bold flex items-center justify-center gap-2 px-4 py-2 rounded-md transition-colors"
                            >
                                <WhatsappLogoIcon className="w-5 h-5" />
                                Contato via WhatsApp
                            </a>
                        </div>


                        <div className="space-y-2">
                            <h3 className="text-2xl font-semibold mb-3">Contatos</h3>
                            <p className="text-gray-400 text-sm"><span className="text-white font-medium">Email:</span> teste@Teste.com</p>
                            <p className="text-gray-400 text-sm"><span className="text-white font-medium">Telefone:</span> (xx)xxx</p>
                            <p className="text-gray-400 text-sm"><span className="text-white font-medium">Base:</span> Rua x, Centro, Saracuruna/RJ</p>
                        </div>


                        <div>
                            <h3 className="text-2xl font-semibold mb-4">Redes Sociais</h3>
                            <div className="flex gap-4">
                                <a href="#" className="hover:text-[#f1c40f] transition-colors">
                                    <FacebookLogoIcon className="w-7 h-7" />
                                </a>
                                <a href="#" className="hover:text-[#f1c40f] transition-colors">
                                    <InstagramLogoIcon className="w-7 h-7" />
                                </a>
                                <a href="#" className="hover:text-[#f1c40f] transition-colors">
                                    <YoutubeLogoIcon className="w-7 h-7" />
                                </a>
                            </div>
                        </div>

                    </footer>
                </div>

            </div>
        </section>
    );
}