// components/Intro.tsx
export default function Intro() {
  return (
    <section className="py-32 px-6 bg-[#050505] text-center">
      
      <h2 className="text-3xl md:text-5xl font-semibold text-white">
        Built for deep transformation
      </h2>

      <p className="mt-6 text-white/50 max-w-2xl mx-auto">
        Superconscious combines neuroscience-inspired audio patterns with adaptive AI to help you shift internal belief systems.
      </p>

      {/* divider glow */}
      <div className="mt-20 h-px w-full max-w-3xl mx-auto bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  )
}