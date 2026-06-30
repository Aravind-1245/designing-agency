const projects = [
  {
    title: 'Lumina Finance App',
    category: 'UI/UX Design',
    gradient: 'from-violet-600 to-brand-500',
    pattern: 'circles',
  },
  {
    title: 'GreenLeaf E-Commerce',
    category: 'Web Development',
    gradient: 'from-emerald-500 to-teal-400',
    pattern: 'lines',
  },
  {
    title: 'Apex Brand Refresh',
    category: 'Brand Identity',
    gradient: 'from-pink-500 to-rose-400',
    pattern: 'dots',
  },
  {
    title: 'Waverly Music Platform',
    category: 'Web Development',
    gradient: 'from-amber-500 to-orange-400',
    pattern: 'circles',
  },
  {
    title: 'Nordvik Dashboard',
    category: 'UI/UX Design',
    gradient: 'from-sky-500 to-blue-400',
    pattern: 'lines',
  },
  {
    title: 'Pulse Marketing Site',
    category: 'Digital Marketing',
    gradient: 'from-fuchsia-500 to-purple-400',
    pattern: 'dots',
  },
]

function PatternOverlay({ pattern }: { pattern: string }) {
  if (pattern === 'circles') {
    return (
      <div className="absolute inset-0 opacity-10">
        {[40, 80, 120].map((size, i) => (
          <div
            key={i}
            className="absolute rounded-full border border-white"
            style={{
              width: size * 2,
              height: size * 2,
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
            }}
          />
        ))}
      </div>
    )
  }
  if (pattern === 'lines') {
    return (
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #fff, #fff 1px, transparent 1px, transparent 12px)',
        }}
      />
    )
  }
  return (
    <div
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage: 'radial-gradient(circle, #fff 1px, transparent 1px)',
        backgroundSize: '16px 16px',
      }}
    />
  )
}

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-28 bg-white dark:bg-gray-950">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <span className="inline-block text-brand-500 font-semibold text-sm uppercase tracking-widest mb-3">
            Our Work
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 dark:text-white">
            Selected{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-violet-500">
              Projects
            </span>
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            A curated showcase of work we're proud of — spanning design, development, and strategy.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
            >
              {/* Thumbnail */}
              <div className={`relative h-56 bg-gradient-to-br ${project.gradient} overflow-hidden`}>
                <PatternOverlay pattern={project.pattern} />

                {/* Center icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                    </svg>
                  </div>
                </div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-5 py-2 rounded-full border border-white text-white text-sm font-semibold translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    View Case Study
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="p-5 border border-t-0 border-gray-100 dark:border-gray-800 rounded-b-2xl bg-white dark:bg-gray-900">
                <span className="text-xs font-semibold text-brand-500 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="mt-1 text-base font-bold text-gray-900 dark:text-white group-hover:text-brand-500 transition-colors">
                  {project.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
