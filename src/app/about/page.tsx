import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowRight, Users, FileText, Clock } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      {/* Hero Section */}
      <div className="max-w-4xl mx-auto text-center mb-16">
        <h1 className="text-5xl font-bold mb-6 text-blue-700">About SGA</h1>
        <p className="text-xl text-gray-600 leading-relaxed max-w-3xl mx-auto">
          The Student Government Association at Saint Louis University serves as the official voice 
          of the student body, advocating for student interests and fostering meaningful dialogue 
          between students, faculty, and administration.
        </p>
      </div>

      {/* Quick Overview Cards */}
      <div className="grid md:grid-cols-3 gap-8 mb-16 max-w-6xl mx-auto">
        <Card className="text-center border-blue-200 hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <Users className="w-8 h-8 text-blue-700" />
            </div>
            <CardTitle className="text-blue-700">Student Advocacy</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              We represent student interests to university administration, ensuring every voice is heard 
              in campus decision-making.
            </p>
          </CardContent>
        </Card>

        <Card className="text-center border-blue-200 hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <FileText className="w-8 h-8 text-blue-700" />
            </div>
            <CardTitle className="text-blue-700">Governance</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              Our three-branch system ensures democratic representation and accountability in all 
              student government operations.
            </p>
          </CardContent>
        </Card>

        <Card className="text-center border-blue-200 hover:shadow-lg transition-shadow">
          <CardHeader>
            <div className="mx-auto mb-4 w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center">
              <Clock className="w-8 h-8 text-blue-700" />
            </div>
            <CardTitle className="text-blue-700">Rich History</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">
              With decades of service to the SLU community, we have a proud legacy of student 
              leadership and campus improvement.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Pages Links */}
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-800">Learn More About SGA</h2>
        <div className="space-y-6">
          <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl text-blue-700 group-hover:text-blue-800">Mission & Vision</CardTitle>
                  <CardDescription className="mt-2">
                    Discover our guiding principles, core values, and vision for the SLU community
                  </CardDescription>
                </div>
                <Button asChild variant="ghost" size="sm" className="group-hover:bg-blue-50">
                  <Link href="/about/mission">
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl text-blue-700 group-hover:text-blue-800">Constitution & Bylaws</CardTitle>
                  <CardDescription className="mt-2">
                    Review our governing documents, organizational structure, and operational procedures
                  </CardDescription>
                </div>
                <Button asChild variant="ghost" size="sm" className="group-hover:bg-blue-50">
                  <Link href="/about/constitution">
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
          </Card>

          <Card className="group hover:shadow-lg transition-all duration-300 border-l-4 border-l-blue-700">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl text-blue-700 group-hover:text-blue-800">History</CardTitle>
                  <CardDescription className="mt-2">
                    Explore the rich legacy of student government at Saint Louis University
                  </CardDescription>
                </div>
                <Button asChild variant="ghost" size="sm" className="group-hover:bg-blue-50">
                  <Link href="/about/history">
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
              </div>
            </CardHeader>
          </Card>
        </div>
      </div>

      {/* Call to Action */}
      <div className="max-w-4xl mx-auto text-center mt-16">
        <div className="bg-blue-50 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-blue-700 mb-4">Get Involved</h3>
          <p className="text-gray-700 mb-6">
            Ready to make a difference at SLU? Join us in representing the student voice and creating positive change.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/contact">Contact Us</Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link href="/leadership">Meet Our Team</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
