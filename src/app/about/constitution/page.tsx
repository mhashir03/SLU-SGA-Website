export default function ConstitutionPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-700 mb-6">Constitution & Bylaws</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">SGA Constitution</h2>
            <p className="text-lg leading-relaxed text-gray-700 mb-4">
              The Student Government Association Constitution serves as the foundational document 
              that outlines the structure, powers, and responsibilities of student government at 
              Saint Louis University.
            </p>
            <div className="bg-blue-50 p-6 rounded-lg">
              <h3 className="text-xl font-semibold text-blue-700 mb-3">Download Documents</h3>
              <div className="space-y-2">
                <a 
                  href="/documents/sga-constitution.pdf" 
                  className="inline-block bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 transition-colors"
                >
                  SGA Constitution (PDF)
                </a>
                <br />
                <a 
                  href="/documents/sga-bylaws.pdf" 
                  className="inline-block bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 transition-colors"
                >
                  SGA Bylaws (PDF)
                </a>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Key Provisions</h2>
            <div className="space-y-4">
              <div className="border-l-4 border-blue-700 pl-4">
                <h3 className="text-lg font-semibold mb-2">Article I: Purpose</h3>
                <p className="text-gray-700">
                  Establishes the mission and scope of the Student Government Association.
                </p>
              </div>
              <div className="border-l-4 border-blue-700 pl-4">
                <h3 className="text-lg font-semibold mb-2">Article II: Structure</h3>
                <p className="text-gray-700">
                  Defines the executive, legislative, and judicial branches of student government.
                </p>
              </div>
              <div className="border-l-4 border-blue-700 pl-4">
                <h3 className="text-lg font-semibold mb-2">Article III: Elections</h3>
                <p className="text-gray-700">
                  Outlines the electoral process and eligibility requirements for candidates.
                </p>
              </div>
              <div className="border-l-4 border-blue-700 pl-4">
                <h3 className="text-lg font-semibold mb-2">Article IV: Amendments</h3>
                <p className="text-gray-700">
                  Establishes procedures for modifying the constitution and bylaws.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Recent Updates</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700 mb-4">
                The constitution was last amended in Spring 2024 to better reflect the evolving 
                needs of our student body and to align with university policies.
              </p>
              <p className="text-sm text-gray-600">
                For questions about the constitution or to propose amendments, please contact 
                the SGA at sga@slu.edu.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
} 