export default function MissionPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-700 mb-6">Mission & Vision</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-lg leading-relaxed text-gray-700">
              The Student Government Association of Saint Louis University serves as the official voice 
              of the student body, advocating for student interests, enhancing campus life, and fostering 
              meaningful dialogue between students, faculty, and administration. We are committed to 
              promoting academic excellence, social justice, and the holistic development of every student.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Vision</h2>
            <p className="text-lg leading-relaxed text-gray-700">
              We envision a vibrant, inclusive campus community where every student feels heard, 
              valued, and empowered to contribute to positive change. Through collaborative leadership 
              and innovative initiatives, we strive to create an environment that reflects the Jesuit 
              values of service, justice, and the pursuit of truth.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-700 mb-3">Integrity</h3>
                <p className="text-gray-700">
                  We act with honesty, transparency, and accountability in all our endeavors.
                </p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-700 mb-3">Inclusivity</h3>
                <p className="text-gray-700">
                  We celebrate diversity and ensure all voices are heard and respected.
                </p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-700 mb-3">Service</h3>
                <p className="text-gray-700">
                  We are committed to serving our fellow students and the broader community.
                </p>
              </div>
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-xl font-semibold text-blue-700 mb-3">Excellence</h3>
                <p className="text-gray-700">
                  We strive for excellence in leadership, advocacy, and student engagement.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
} 