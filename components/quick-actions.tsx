import { BookOpen, Users, Award } from 'lucide-react'
import Link from 'next/link'

export default function QuickActions() {
  const actions = [
    {
      icon: BookOpen,
      title: 'Explore Programs',
      description: 'Discover our comprehensive range of technical programs',
      href: '/programs',
      color: 'text-accent',
    },
    {
      icon: Users,
      title: 'Join Community',
      description: 'Connect with thousands of aspiring tech professionals',
      href: '/community',
      color: 'text-primary',
    },
    {
      icon: Award,
      title: 'View Achievements',
      description: 'See our students&apos; success stories and placements',
      href: '/achievements',
      color: 'text-secondary',
    },
  ]

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {actions.map((action) => {
            const Icon = action.icon
            return (
              <Link key={action.title} href={action.href}>
                <div className="bg-card rounded-xl p-6 shadow-md hover:shadow-lg transition-all cursor-pointer border border-border hover:border-accent/50">
                  <Icon className={`${action.color} mb-4`} size={32} />
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {action.title}
                  </h3>
                  <p className="text-muted-foreground text-sm">
                    {action.description}
                  </p>
                </div>
              </Link>
            )
          })}
        </div>
      </div>
    </div>
  )
}
