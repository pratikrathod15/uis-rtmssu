export default function PuneCentrePage() {
    return (
        <div className="bg-white text-gray-800">

            {/* 🔷 HERO */}
            <div className="bg-gray-100 py-16 text-center">
                <h1 className="text-3xl md:text-4xl font-semibold">
                    MSSU Pune Campus
                </h1>
                <p className="text-gray-600 mt-2">
                    A hub for skill-based education and industry readiness
                </p>
            </div>

            {/* 🔷 CONTENT */}
            <div className="max-w-6xl mx-auto px-6 py-12">

                {/* About */}
                <h2 className="text-2xl font-semibold mb-4">
                    About Pune Campus
                </h2>

                <p className="text-gray-600 mb-4 leading-relaxed">
                    The MSSU Pune Campus is designed to deliver high-quality,
                    industry-aligned education with a focus on practical learning
                    and employability. The campus integrates modern infrastructure,
                    experienced faculty, and strong industry partnerships.
                </p>

                <p className="text-gray-600 mb-10 leading-relaxed">
                    Students are exposed to real-world scenarios through projects,
                    internships, workshops, and skill-based programs. The goal is to
                    bridge the gap between academic learning and industry demands.
                </p>

                {/* Facilities */}
                <h2 className="text-2xl font-semibold mb-6">
                    Facilities & Infrastructure
                </h2>

                <ul className="list-disc pl-6 text-gray-600 mb-10 space-y-2">
                    <li>Modern classrooms with digital learning tools</li>
                    <li>Advanced computer and engineering labs</li>
                    <li>Industry-oriented training centers</li>
                    <li>Workshops and innovation labs</li>
                    <li>Placement and career support cell</li>
                </ul>

                {/* Programs */}
                <h2 className="text-2xl font-semibold mb-6">
                    Programs Offered
                </h2>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
                        <h3 className="font-semibold mb-2">Engineering & Technology</h3>
                        <p className="text-gray-600 text-sm">
                            Programs in software development, AI, cloud computing, and more.
                        </p>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-xl shadow-sm">
                        <h3 className="font-semibold mb-2">Management & Commerce</h3>
                        <p className="text-gray-600 text-sm">
                            Business, finance, and entrepreneurship-focused programs.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    )
}