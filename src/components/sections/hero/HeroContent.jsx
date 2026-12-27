import HeroStats from './HeroStats'

const button = 'inline-flex h-12 items-center justify-center rounded-full px-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172B3A]'

export default function HeroContent() {
  return (
    <div>
      <p className="mb-5 inline-block rounded-full bg-[#85CED1]/20 px-4 py-2 text-sm font-semibold text-[#172B3A]">
        &lt;/&gt; Software Engineer
      </p>
      <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
        Hello, I’m<br /><span className="text-[#2F8F94]">Khatoon</span> Badrea
      </h1>
      <p className="mt-6 max-w-lg text-base leading-[1.65] text-[#4A5D6B]">
        I build digital solutions, turn ideas into reality, and create meaningful tech experiences.
      </p>
      <div data-no-trail className="mt-8 flex w-fit flex-wrap gap-4">
        <a href="#projects" className={`${button} bg-[#172B3A] text-white hover:bg-[#24465d]`}>Explore My Work ↗</a>
        <a href="/cv.pdf" download className={`${button} border border-[#7C8F9A] bg-white text-[#172B3A] hover:bg-[#F5F8F8]`}>Download CV ↓</a>
      </div>
      <HeroStats />
    </div>
  )
}
