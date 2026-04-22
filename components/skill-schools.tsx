import { Zap } from 'lucide-react'
import Link from 'next/link'

export default function SkillSchools() {
  const schools = [
    {
      name: 'Web Development',
      icon: '🌐',
      skills: 'React, Node.js, Next.js',
      color: 'bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200',
    },
    {
      name: 'Data Science',
      icon: '📊',
      skills: 'Python, ML, Analytics',
      color: 'bg-gradient-to-br from-green-50 to-green-100 border-green-200',
    },
    {
      name: 'Cloud Computing',
      icon: '☁️',
      skills: 'AWS, Azure, GCP',
      color: 'bg-gradient-to-br from-purple-50 to-purple-100 border-purple-200',
    },
    {
      name: 'Mobile Development',
      icon: '📱',
      skills: 'iOS, Android, Flutter',
      color: 'bg-gradient-to-br from-orange-50 to-orange-100 border-orange-200',
    },
    {
      name: 'AI & ML',
      icon: '🤖',
      skills: 'Deep Learning, NLP, CV',
      color: 'bg-gradient-to-br from-red-50 to-red-100 border-red-200',
    },
    {
      name: 'Cybersecurity',
      icon: '🔒',
      skills: 'Security, Ethical Hacking',
      color: 'bg-gradient-to-br from-yellow-50 to-yellow-100 border-yellow-200',
    },
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Zap className="text-accent" size={28} />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Skill Schools
            </h2>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Specialized training in cutting-edge technologies led by industry experts
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {schools.map((school) => (
            <Link key={school.name} href="/skill-schools">
              <div className={`${school.color} border rounded-2xl p-8 hover:shadow-lg transition-all cursor-pointer h-full`}>
                <div className="text-5xl mb-4">{school.icon}</div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {school.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  {school.skills}
                </p>
                <button className="text-primary font-semibold text-sm hover:gap-2 flex items-center gap-1 transition-all">
                  Explore
                  <span>→</span>
                </button>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
