const services = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    title: 'UI/UX Design',
    description:
      'User-centered design that balances aesthetics with function. We create intuitive interfaces your users will love.',
    color: 'from-violet-500/10 to-brand-500/10',
    accent: 'text-violet-500',
    border: 'border-violet-500/20 hover:border-violet-500/60',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
      </svg>
    ),
    title: 'Web Development',
    description:
      'Fast, scalable, and accessible web applications built with modern frameworks like Next.js and React.',
    color: 'from-brand-500/10 to-sky-500/10',
    accent: 'text-brand-500',
    border: 'border-brand-500/20 hover:border-brand-500/60',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
      </svg>
    ),
    title: 'Brand Identity',
    description:
      'Strategic branding that communicates your values and sets you apart — logos, systems, and guidelines.',
    color: 'from-pink-500/10 to-rose-500/10',
    accent: 'text-pink-500',
    border: 'border-pink-500/20 hover:border-pink-500/60',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
    title: 'Digital Marketing',
    description:
      'Data-driven campaigns across SEO, social media, and paid ads that convert visitors into loyal customers.',
    color: 'from-emerald-500/10 to-teal-500/10',
    accent: 'text-emerald-500',
    border: 'border-emerald-500/20 hover:border-emerald-500/60',
  },
]

export default function Services() {
  return (
    <section id="services" className="py-28 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block text-brand-500 font-semibold text-sm uppercase tracking-widest mb-3">
            What We Do
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
            Services Built to{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-violet-500">
              Perform
            </span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            From concept to launch, we deliver end-to-end digital solutions that help businesses grow.
          </p>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((s) => (
            <div
              key={s.title}
              className={`group relative rounded-2xl border bg-white dark:bg-gray-800/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:hover:shadow-brand-500/5 ${s.border}`}
            >
              {/* Gradient glow on hover */}
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${s.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />

              <div className="relative">
                <div className={`w-12 h-12 rounded-xl bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-5 ${s.accent} group-hover:scale-110 transition-transform duration-300`}>
                  {s.icon}
                </div>
                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-2">
                  {s.title}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                  {s.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
