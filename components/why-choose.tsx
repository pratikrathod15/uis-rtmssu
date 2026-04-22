import { Users, Target, Briefcase } from 'lucide-react'

export default function WhyChoose() {
  const reasons = [
    {
      icon: Users,
      title: 'Expert Mentorship',
      description: 'Learn from industry veterans with 10+ years of experience in top tech companies',
    },
    {
      icon: Target,
      title: 'Practical Learning',
      description: 'Hands-on projects, real-world case studies, and industry simulations throughout',
    },
    {
      icon: Briefcase,
      title: 'Career Support',
      description: 'Dedicated placement team ensuring job readiness and career advancement',
    },
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Why Choose RT-MSSU?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We stand out from the crowd with our comprehensive approach to technical education
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <div key={reason.title} className="bg-white rounded-2xl p-8 shadow-md hover:shadow-lg transition-all border border-border">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                    <Icon className="text-white" size={28} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 text-center">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  {reason.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
