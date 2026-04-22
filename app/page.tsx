import Navbar from '@/components/navbar'
import Hero from '@/components/hero'
import QuickActions from '@/components/quick-actions'
import Welcome from '@/components/welcome'
import Programs from '@/components/programs'
import SkillSchools from '@/components/skill-schools'
import WhyChoose from '@/components/why-choose'
import Banner from '@/components/banner'
import StudentCorner from '@/components/student-corner'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="w-full">
      <Navbar />
      <Hero />
      <QuickActions />
      <Welcome />
      <Programs />
      <SkillSchools />
      <WhyChoose />
      <Banner />
      <StudentCorner />
      <Footer />
    </main>
  )
}
