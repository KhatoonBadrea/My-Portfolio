const STATS = [
  { value: '3+', label: 'Years experience' },
  { value: '8+', label: 'Projects' },
  { value: 'B.Sc.', label: 'Software Engineering' },
]
export default function HeroStats() {
  return (
    <dl className="mt-12 flex flex-wrap gap-y-4 divide-x divide-[#85CED1]/50">
      {STATS.map(s => (
        <div key={s.label} className="flex flex-col-reverse px-5 first:pl-0">
          <dt className="text-sm leading-[1.5] text-[#5F707C]">{s.label}</dt>
          <dd className="text-xl font-bold leading-[1.2] text-[#172B3A]">{s.value}</dd>
        </div>
      ))}
    </dl>
  )
}
