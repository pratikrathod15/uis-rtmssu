import { ArrowRight } from 'lucide-react'
import Link from 'next/link'

export default function Programs() {
  const skillSchools = [
    {
      title: 'School of Science Engineering & Technology Skills',
      image: '/school1.png',
      slug: 'engineering',
    },
    {
      title: 'School of Management & Commerce Skills',
      image: '/school2.png',
      slug: 'management',
    },
    {
      title: 'School of Humanities Skills',
      image: '/school3.png',
      slug: 'humanities',
    },
    {
      title: 'Design & Creative Skills',
      image: '/school4.png',
      slug: 'design',
    },
  ]

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Skill Schools
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Explore our specialized schools designed for skill-based education and industry readiness
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillSchools.map((school) => (
            <Link
              key={school.slug}
              href={`/skill-schools/${school.slug}`}
              className="block"
            >
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition text-center cursor-pointer h-64 flex flex-col justify-between">

                {/* IMAGE */}
                <img
                  src={school.image}
                  alt={school.title}
                  className="mx-auto h-24 object-contain"
                />

                {/* TITLE */}
                <h3 className="text-sm font-medium text-gray-800 mt-4">
                  {school.title}
                </h3>

              </div>
            </Link>
          ))}
        </div>


      </div>
    </section>
  )
}
