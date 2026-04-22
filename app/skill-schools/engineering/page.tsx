export default function EngineeringPage() {
    return (
        <div className="bg-white text-gray-800">

            {/* 🔷 HERO SECTION */}
            <div className="bg-blue-900 text-white py-16 px-6 text-center">
                <h1 className="text-3xl md:text-4xl font-bold">
                    School of Science Engineering & Technology Skills
                </h1>
            </div>

            {/* 🔷 CONTENT SECTION */}
            <div className="max-w-6xl mx-auto px-6 py-12">

                {/* Title */}
                <h2 className="text-2xl font-bold mb-4">
                    School of Science Engineering & Technology Skills
                </h2>

                {/* Description */}
                <p className="text-gray-600 mb-4 leading-relaxed">
                    The School of Science, Engineering & Technology Skills is committed to
                    developing technically skilled, innovation-driven, and future-ready professionals.
                    It combines strong academic foundations in engineering, applied sciences,
                    and information technology with hands-on skill training.
                </p>

                <p className="text-gray-600 mb-4 leading-relaxed">
                    The curriculum is designed to prepare students for real-world challenges
                    using simulation labs, modern tools, and industry-based learning environments.
                    Students gain practical exposure through live projects, prototyping,
                    workshops, and industry bootcamps.
                </p>

                <p className="text-gray-600 mb-10 leading-relaxed">
                    The programs are aligned with industry needs such as software development,
                    electronics, AI, data science, renewable energy, and manufacturing.
                    Strong industry collaborations ensure internships, on-the-job training,
                    and placement opportunities for students.
                </p>

                {/* 🔷 UNDERGRADUATE */}
                <h3 className="text-xl font-semibold text-center mb-6">
                    Undergraduate Programs
                </h3>

                <div className="flex flex-col md:flex-row items-center gap-6 mb-12">

                    <img
                        src="/ug.jpg"
                        alt="engineering"
                        className="w-64 h-40 object-cover rounded-lg"
                    />

                    <div>
                        <h4 className="font-semibold mb-2">
                            Diploma / B.Voc / B.Tech
                        </h4>

                        <p className="text-gray-600 mb-3">
                            These programs focus on practical engineering skills including
                            programming, system design, and real-world problem solving.
                            Students gain exposure to modern technologies and industry tools.
                        </p>

                        <button className="border px-4 py-2 rounded-md hover:bg-gray-100">
                            Learn more →
                        </button>
                    </div>
                </div>

                {/* 🔷 POSTGRADUATE */}
                <h3 className="text-xl font-semibold text-center mb-6">
                    Postgraduate Programs
                </h3>

                <div className="flex flex-col md:flex-row items-center gap-6">

                    <img
                        src="/pg.jpg"
                        alt="pg"
                        className="w-64 h-40 object-cover rounded-lg"
                    />

                    <div>
                        <h4 className="font-semibold mb-2">
                            M.Tech / M.Sc Programs
                        </h4>

                        <p className="text-gray-600 mb-3">
                            Advanced programs in areas such as Artificial Intelligence,
                            Cloud Computing, Cyber Security, IoT, and Data Science,
                            designed to build expertise and industry readiness.
                        </p>

                        <button className="border px-4 py-2 rounded-md hover:bg-gray-100">
                            Learn more →
                        </button>
                    </div>
                </div>

            </div>
        </div>
    )
}