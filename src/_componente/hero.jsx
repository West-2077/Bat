import { WhatsappLogoIcon } from '@phosphor-icons/react'
import FotoHero from '../assets/images.jpeg';

export function Hero() {
    return (
        <section className="bg-[#0A0A0B] text-white relative overflow-hidden min-h-[600px] flex items-center">


            <div className='absolute inset-0 z-0'>
                <img
                    src={FotoHero}
                    alt='foto background'
                    className='w-full h-full object-cover object-top opacity-65'
                />

                <div className='absolute inset-0 bg-gradient-to-r from-[#0A0A0B] via-[#0A0A0B]/80 to-transparent'></div>
            </div>

            <div className='container mx-auto pt-16 pb-16 px-4 relative z-10'>
                <article className='max-w-2xl'>
                    <div className='space-y-6'>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                            Trazendo a Verdade À tona.
                        </h1>

                        <p className="text-lg text-gray-200 max-w-lg">
                            Operamos onde a luz não alcança. Investigação particular de alta precisão, análise de dados e inteligência digital para desvendar o que tentaram ocultar no caos.
                        </p>

                        <div className='mt-10'>
                            <a target='_blank'
                                href={'https://wa.me/556799998888?text=Vim pelo site e gostaria de mais informações.'}
                                className="bg-yellow-400 hover:bg-yellow-500 text-black px-8 py-4 rounded-md font-bold transition-all shadow-[0_0_20px_rgba(253,224,71,0.4)] flex items-center justify-center w-fit gap-2">
                                <WhatsappLogoIcon className='w-6 h-6 text-black' />
                                Contato via WhatsApp
                            </a>
                        </div>
                    </div>
                </article>
            </div>
        </section>
    )
}