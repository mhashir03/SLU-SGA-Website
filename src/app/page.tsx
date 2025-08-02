import React from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarIcon, ChevronRightIcon, FileTextIcon, MegaphoneIcon, UsersIcon } from "lucide-react"

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative w-full h-[500px] flex items-center justify-center bg-gradient-to-br from-blue-800 via-blue-700 to-blue-600">
        {/* Uncomment this div when you have a campus background image */}
        {/* 
        <div className="absolute inset-0 z-0">
          <img
            src="/campus-background.jpg"
            alt="SLU Campus"
            className="w-full h-full object-cover brightness-50"
          />
        </div>
        */}
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <img src="/sga-logo.png" alt="SLU SGA Logo" className="w-24 h-24 mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Student Government Association</h1>
          <p className="text-xl text-white/90 mb-8">
            Representing the voice of Saint Louis University students since 1920
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button asChild size="lg" className="bg-blue-700 hover:bg-blue-800">
              <Link href="/initiatives">Our Initiatives</Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white/10 text-white border-white hover:bg-white/20"
            >
              <Link href="/contact">Get Involved</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="py-12 bg-blue-50">
        <div className="container px-4 mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <MegaphoneIcon className="h-6 w-6 text-blue-700" />
            <h2 className="text-3xl font-bold text-gray-900">Latest Announcements</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Spring Election Results</CardTitle>
                <CardDescription>Posted on May 15, 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Congratulations to our newly elected SGA officers for the 2025-2026 academic year! View the full
                  election results and meet your new representatives.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="flex items-center gap-1">
                  Read More <ChevronRightIcon className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Campus Safety Initiative</CardTitle>
                <CardDescription>Posted on May 10, 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  SGA is partnering with Campus Security to enhance safety measures across campus. Learn about the new
                  safety app and upcoming self-defense workshops.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="flex items-center gap-1">
                  Read More <ChevronRightIcon className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Budget Proposals Due</CardTitle>
                <CardDescription>Posted on May 5, 2025</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Student organizations must submit their budget proposals for the Fall 2025 semester by May 30th.
                  Access the submission portal through your SLU account.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="ghost" className="flex items-center gap-1">
                  Read More <ChevronRightIcon className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 container px-4 mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900">How We Serve You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <Link href="/leadership" className="group">
            <div className="flex flex-col items-center text-center p-6 rounded-lg border border-gray-200 bg-white hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                <UsersIcon className="h-8 w-8 text-blue-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Leadership</h3>
              <p className="text-gray-600">Meet your elected representatives and learn about their roles.</p>
            </div>
          </Link>
          <Link href="/initiatives" className="group">
            <div className="flex flex-col items-center text-center p-6 rounded-lg border border-gray-200 bg-white hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                <FileTextIcon className="h-8 w-8 text-blue-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Initiatives</h3>
              <p className="text-gray-600">Discover our ongoing projects and how they impact campus life.</p>
            </div>
          </Link>
          <Link href="/events" className="group">
            <div className="flex flex-col items-center text-center p-6 rounded-lg border border-gray-200 bg-white hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                <CalendarIcon className="h-8 w-8 text-blue-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Events</h3>
              <p className="text-gray-600">Stay updated on upcoming meetings and social events.</p>
            </div>
          </Link>
          <Link href="/resources" className="group">
            <div className="flex flex-col items-center text-center p-6 rounded-lg border border-gray-200 bg-white hover:shadow-md transition-all">
              <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center mb-4 group-hover:bg-blue-700 transition-colors">
                <MegaphoneIcon className="h-8 w-8 text-blue-700 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Resources</h3>
              <p className="text-gray-600">Access forms, guidelines, and helpful information for students.</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-gray-50">
        <div className="container px-4 mx-auto">
          <div className="flex items-center gap-2 mb-8">
            <CalendarIcon className="h-6 w-6 text-blue-700" />
            <h2 className="text-3xl font-bold text-gray-900">Upcoming Events</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>General Assembly Meeting</CardTitle>
                <CardDescription>May 25, 2025 • 6:00 PM • Busch Student Center</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Bi-weekly general assembly meeting open to all students. Come voice your concerns and hear updates on
                  current initiatives.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline">Add to Calendar</Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Student Town Hall</CardTitle>
                <CardDescription>June 2, 2025 • 5:30 PM • Tegeler Hall</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Join us for an open forum with university administration to discuss campus dining options and meal
                  plan changes.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline">Add to Calendar</Button>
              </CardFooter>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>End of Year Celebration</CardTitle>
                <CardDescription>June 10, 2025 • 7:00 PM • Quad</CardDescription>
              </CardHeader>
              <CardContent>
                <p>
                  Celebrate the end of the academic year with food, music, and activities. All students are welcome to
                  attend.
                </p>
              </CardContent>
              <CardFooter>
                <Button variant="outline">Add to Calendar</Button>
              </CardFooter>
            </Card>
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline">
              <Link href="/events">View All Events</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
