import { CheckCircle } from 'lucide-react'

export default function Welcome() {
  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left - Text Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
              Welcome to RT-MSSU
            </h2>
            <p className="text-muted-foreground text-lg mb-6 leading-relaxed">
              At Rise Together - Multi-Skill Success Universe (RT-MSSU), we believe in transforming potential into excellence. Our institution is dedicated to providing world-class technical education combined with practical skill development.
            </p>
            <div className="space-y-4">
              <div className="flex gap-3 items-start">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-foreground">Industry-Aligned Curriculum</h3>
                  <p className="text-muted-foreground text-sm">Designed with input from leading tech companies</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-foreground">Expert Faculty</h3>
                  <p className="text-muted-foreground text-sm">Experienced professionals from tech industry</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <CheckCircle className="text-accent flex-shrink-0 mt-1" size={20} />
                <div>
                  <h3 className="font-semibold text-foreground">Guaranteed Placements</h3>
                  <p className="text-muted-foreground text-sm">95%+ placement rate with top companies</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Stats */}
          <div className="grid grid-cols-2 gap-6">
            <div className="bg-primary rounded-xl p-6 text-center shadow-md">
              <div className="text-4xl font-bold text-white mb-2">10K+</div>
              <p className="text-white/80 text-sm">Students Trained</p>
            </div>
            <div className="bg-secondary rounded-xl p-6 text-center shadow-md">
              <div className="text-4xl font-bold text-white mb-2">500+</div>
              <p className="text-white/80 text-sm">Placement Partners</p>
            </div>
            <div className="bg-accent rounded-xl p-6 text-center shadow-md">
              <div className="text-4xl font-bold text-white mb-2">95%</div>
              <p className="text-white/80 text-sm">Success Rate</p>
            </div>
            <div className="bg-primary rounded-xl p-6 text-center shadow-md">
              <div className="text-4xl font-bold text-white mb-2">50+</div>
              <p className="text-white/80 text-sm">Course Programs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
