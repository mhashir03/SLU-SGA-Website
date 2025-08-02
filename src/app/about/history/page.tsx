export default function HistoryPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-blue-700 mb-6">History of Student Government at SLU</h1>
        
        <div className="space-y-8">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Legacy</h2>
            <p className="text-lg leading-relaxed text-gray-700 mb-6">
              The Student Government Association at Saint Louis University has a rich history 
              spanning decades of student advocacy, leadership development, and campus improvement. 
              From humble beginnings to the comprehensive organization we are today, SGA has 
              consistently served as the voice of the student body.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Timeline of Achievement</h2>
            <div className="space-y-6">
              <div className="border-l-4 border-blue-700 pl-6">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">1950s - Formation</h3>
                <p className="text-gray-700">
                  The first formal student government structures were established, creating 
                  a foundation for student representation and advocacy.
                </p>
              </div>
              
              <div className="border-l-4 border-blue-700 pl-6">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">1960s-70s - Growth</h3>
                <p className="text-gray-700">
                  During the era of social change, SLU&apos;s student government evolved to address 
                  civil rights, anti-war protests, and campus democracy initiatives.
                </p>
              </div>
              
              <div className="border-l-4 border-blue-700 pl-6">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">1980s-90s - Modernization</h3>
                <p className="text-gray-700">
                  The SGA structure was modernized with the current three-branch system, 
                  establishing clearer roles and responsibilities.
                </p>
              </div>
              
              <div className="border-l-4 border-blue-700 pl-6">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">2000s - Expansion</h3>
                <p className="text-gray-700">
                  New committees and initiatives were launched, including enhanced diversity 
                  programs and sustainability efforts.
                </p>
              </div>
              
              <div className="border-l-4 border-blue-700 pl-6">
                <h3 className="text-xl font-semibold text-blue-700 mb-2">2010s-Present - Innovation</h3>
                <p className="text-gray-700">
                  Digital transformation, increased student engagement, and expanded programming 
                  have defined the modern era of SLU student government.
                </p>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Notable Achievements</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-700 mb-3">Campus Improvements</h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• Extended library hours</li>
                  <li>• Improved dining options</li>
                  <li>• Enhanced campus safety measures</li>
                  <li>• New student center facilities</li>
                </ul>
              </div>
              
              <div className="bg-blue-50 p-6 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-700 mb-3">Student Services</h3>
                <ul className="text-gray-700 space-y-1">
                  <li>• Mental health awareness programs</li>
                  <li>• Academic support initiatives</li>
                  <li>• Career development workshops</li>
                  <li>• Cultural celebration events</li>
                </ul>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Looking Forward</h2>
            <div className="bg-gray-50 p-6 rounded-lg">
              <p className="text-gray-700">
                As we continue to build on our proud history, the SGA remains committed to 
                evolving with the needs of our student body while maintaining the core values 
                of service, advocacy, and leadership that have defined us for generations. 
                We invite you to be part of this ongoing story.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
} 