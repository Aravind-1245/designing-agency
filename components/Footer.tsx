export default function Footer() {
  return (
    <footer className="bg-gray-950 text-gray-400 py-12">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-lg bg-brand-500 flex items-center justify-center text-white font-bold text-xs">
            PF
          </span>
          <span className="font-bold text-white text-sm">
            Pixel<span className="text-brand-500">forge</span>
          </span>
        </div>

        <p className="text-sm text-center">
          © {new Date().getFullYear()} Pixelforge Studio. All rights reserved.
        </p>

        <div className="flex items-center gap-4 text-sm">
          {['Privacy', 'Terms', 'Sitemap'].map((item) => (
            <a key={item} href="#" className="hover:text-white transition-colors">
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
