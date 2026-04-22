import { GraduationCap } from 'lucide-react'

export default function Hero() {
  return (
    <div className="relative w-full h-96 bg-gradient-to-r from-primary to-secondary overflow-hidden">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-black/30"></div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        <div className="flex items-center gap-3 mb-4">
          <GraduationCap className="text-accent" size={32} />
          <h1 className="text-4xl md:text-5xl font-bold text-white text-balance">Rise Together</h1>
        </div>
        <p className="text-lg md:text-xl text-white/90 max-w-2xl text-balance">
          Mastering Skills, Shaping Futures
        </p>
        <p className="text-base md:text-lg text-white/80 mt-2 max-w-2xl">
          Premier institution for technical education and skill development
        </p>
      </div>
    </div>
  )
}
