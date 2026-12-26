import HeroStats from './HeroStats'

const button = 'rounded-full px-7 py-3.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#172B3A]'

export default function HeroContent() {
  return (
    <div>
      <p  className="mb-5 inline-block rounded-full bg-[#85CED1]/20 px-4 py-2 text-sm font-semibold">
        &lt;/&gt; Software Engineer
      </p>
      <h1 className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl xl:text-7xl">
        Hello, I’m<br /><span className="text-[#4bb8d4]">Khatoon</span> Badrea
      </h1>
      <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#172B3A]/70">
        I build digital solutions, turn ideas into reality, and create meaningful tech experiences.
      </p>
      <div data-no-trail className="mt-8 flex w-fit flex-wrap gap-4">
        <a href="#projects" className={`${button} bg-[#172B3A] text-white hover:bg-[#24465d]`}>Explore My Work ↗</a>
        <a href="/cv.pdf" download className={`${button} border border-[#85CED1] hover:bg-[#F5F8F8]`}>Download CV ↓</a>
      </div>
      <HeroStats />
    </div>
  )
}
