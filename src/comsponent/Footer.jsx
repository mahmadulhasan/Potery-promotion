const Footer = () => {
  return (
    <footer className="w-full px-6 md:px-16 lg:px-24 py-10 flex items-center justify-between text-[11px] tracking-[0.25em] uppercase text-gray-400 backdrop-blur-xs">

      {/* Left */}
      <div className="text-white tracking-[0.3em]">
        CERNE · STUDIO
      </div>

      {/* Center Links */}
      <div className="hidden md:flex gap-10">
        <span className="hover:text-white transition">LinkedIn</span>
        <span className="hover:text-white transition">Privacy</span>
        <span className="hover:text-white transition">Legal Notice</span>
        <span className="hover:text-white transition">Accessibility</span>
      </div>

      {/* Right */}
      <div className="text-gray-500">
        © 2026 CERNE·Studio
      </div>

    </footer>
  )
}

export default Footer