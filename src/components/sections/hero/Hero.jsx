import HeroContent from './HeroContent'
import HeroVisual from './HeroVisual'
import './hero.css'

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-svh flex-col overflow-hidden bg-white text-[#172B3A]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] md:block"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 100% 0%, rgba(174,233,246,0.9) 0%, rgba(207,242,250,0.45) 45%, rgba(255,255,255,0) 78%),' +
            'radial-gradient(ellipse 80% 55% at 100% 82%, rgba(174,233,246,0.8) 0%, rgba(196,238,247,0.4) 45%, rgba(255,255,255,0) 80%),' +
            'radial-gradient(ellipse 70% 75% at 60% 55%, rgba(216,244,250,0.8) 0%, rgba(232,249,253,0.4) 55%, rgba(255,255,255,0) 82%)',
          maskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, #000 80%, transparent 100%)',
        }}
      />
      <div className="container hero-grid relative grid flex-1 items-center gap-10 pb-12 pt-28 md:grid-cols-2 md:pb-14 md:pt-28 lg:pb-16 lg:pt-32">
        <div className="order-2 min-w-0 md:order-1">
          <HeroContent />
        </div>
        <div className="hero-visual-wrap order-1 min-w-0 md:order-2">
          <HeroVisual />
        </div>
      </div>
    </section>
  )
}
