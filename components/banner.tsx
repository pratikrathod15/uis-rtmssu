import Link from 'next/link'

export default function Banner() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary via-secondary to-primary">
      <div className="max-w-7xl mx-auto">
        <div className="rounded-2xl bg-black/10 backdrop-blur-sm p-12 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 text-balance">
            Ready to Transform Your Career?
          </h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of successful graduates who have landed their dream jobs at top tech companies
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/admissions" className="inline-block">
              <button className="bg-white text-primary px-8 py-4 rounded-xl font-semibold hover:bg-accent hover:text-white transition-all flex items-center justify-center gap-2">
                Apply Now
                <span className="text-xl">→</span>
              </button>
            </Link>
            <Link href="/contact" className="inline-block">
              <button className="bg-accent text-white px-8 py-4 rounded-xl font-semibold hover:bg-white hover:text-accent transition-all flex items-center justify-center gap-2">
                Contact Us
                <span className="text-xl">📞</span>
              </button>
            </Link>
          </div>

          <p className="text-white/70 text-sm mt-8">
            Limited seats available. Enroll today and secure your future in tech.
          </p>
        </div>
      </div>
    </section>
  )
}
