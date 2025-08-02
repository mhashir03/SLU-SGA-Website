import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckCircle2Icon, ClockIcon, HeartIcon, LightbulbIcon, ShieldIcon, UsersIcon } from "lucide-react"

export default function InitiativesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Our Initiatives</h1>
        <p className="text-xl text-muted-foreground">
          Discover the projects and policies SGA is working on to improve student life at Saint Louis University.
        </p>
      </div>

      <Tabs defaultValue="current" className="max-w-4xl mx-auto">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="current">Current Initiatives</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
          <TabsTrigger value="proposed">Proposed</TabsTrigger>
        </TabsList>

        <TabsContent value="current" className="mt-6">
          <div className="grid gap-8">
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">In Progress</Badge>
                      <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Student Life</Badge>
                    </div>
                    <CardTitle className="text-2xl">Mental Health Resources Expansion</CardTitle>
                    <CardDescription>Increasing access to mental health services on campus</CardDescription>
                  </div>
                  <HeartIcon className="h-6 w-6 text-red-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>Progress</span>
                    <span>65%</span>
                  </div>
                  <Progress value={65} className="h-2" />
                </div>
                <div className="prose max-w-none">
                  <p>This initiative aims to expand mental health resources available to students by:</p>
                  <ul>
                    <li>Extending University Counseling Center hours to include evenings and weekends</li>
                    <li>Hiring additional counselors to reduce wait times</li>
                    <li>Creating a peer support program for students</li>
                    <li>Developing a mental health awareness campaign</li>
                  </ul>
                  <p>
                    We&apos;ve secured funding for two additional counselors and extended hours will begin next semester. The
                    peer support program is currently in development with training scheduled for the fall.
                  </p>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-sm text-muted-foreground flex items-center gap-1">
                  <ClockIcon className="h-4 w-4" />
                  <span>Updated 2 weeks ago</span>
                </div>
                <Button>Learn More</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">In Progress</Badge>
                      <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">Academics</Badge>
                    </div>
                    <CardTitle className="text-2xl">Extended Library Hours</CardTitle>
                    <CardDescription>Expanding Pius Library hours during exam periods</CardDescription>
                  </div>
                  <LightbulbIcon className="h-6 w-6 text-yellow-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>Progress</span>
                    <span>80%</span>
                  </div>
                  <Progress value={80} className="h-2" />
                </div>
                <div className="prose max-w-none">
                  <p>
                    This initiative seeks to extend Pius Library hours during midterm and final exam periods to provide
                    students with 24/7 access to study spaces.
                  </p>
                  <p>We&apos;ve worked with library administration and campus security to develop a plan that ensures:</p>
                  <ul>
                    <li>24/7 access to the main floors during the two weeks before finals</li>
                    <li>Extended hours (until 2 AM) during midterm weeks</li>
                    <li>Additional security personnel during overnight hours</li>
                    <li>Coffee and snack services available during extended hours</li>
                  </ul>
                  <p>The pilot program will begin this semester during finals week.</p>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-sm text-muted-foreground flex items-center gap-1">
                  <ClockIcon className="h-4 w-4" />
                  <span>Updated 1 week ago</span>
                </div>
                <Button>Learn More</Button>
              </CardFooter>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">In Progress</Badge>
                      <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100">Campus Safety</Badge>
                    </div>
                    <CardTitle className="text-2xl">Campus Safety App</CardTitle>
                    <CardDescription>Developing a mobile safety application for SLU students</CardDescription>
                  </div>
                  <ShieldIcon className="h-6 w-6 text-blue-500" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-4">
                  <div className="flex justify-between mb-1 text-sm">
                    <span>Progress</span>
                    <span>40%</span>
                  </div>
                  <Progress value={40} className="h-2" />
                </div>
                <div className="prose max-w-none">
                  <p>
                    SGA is working with the Department of Public Safety and IT Services to develop a campus safety
                    mobile app that will include:
                  </p>
                  <ul>
                    <li>One-touch emergency calling to DPS</li>
                    <li>Friend Walk feature to share your location with trusted contacts</li>
                    <li>Campus shuttle tracking</li>
                    <li>Safety notifications and alerts</li>
                    <li>Resources for reporting incidents</li>
                  </ul>
                  <p>
                    The app is currently in development with a beta version expected to be available for testing by the
                    end of the semester.
                  </p>
                </div>
              </CardContent>
              <CardFooter className="flex justify-between">
                <div className="text-sm text-muted-foreground flex items-center gap-1">
                  <ClockIcon className="h-4 w-4" />
                  <span>Updated 3 days ago</span>
                </div>
                <Button>Learn More</Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="completed" className="mt-6">
          <div className="grid gap-6">
            {[
              {
                title: "Dining Hall Improvements",
                description: "Extended hours and menu diversity in campus dining facilities",
                category: "Student Life",
                icon: <UsersIcon className="h-5 w-5 text-green-500" />,
                completion: "Completed Spring 2025",
              },
              {
                title: "Textbook Exchange Program",
                description: "Student-run system for buying and selling used textbooks",
                category: "Academics",
                icon: <LightbulbIcon className="h-5 w-5 text-yellow-500" />,
                completion: "Completed Fall 2024",
              },
              {
                title: "Sustainability Initiative",
                description: "Campus-wide recycling program and reduction of single-use plastics",
                category: "Campus Infrastructure",
                icon: <ShieldIcon className="h-5 w-5 text-blue-500" />,
                completion: "Completed Spring 2024",
              },
              {
                title: "Student Organization Funding Reform",
                description: "Streamlined process for student organizations to request funding",
                category: "Finance",
                icon: <UsersIcon className="h-5 w-5 text-purple-500" />,
                completion: "Completed Fall 2023",
              },
            ].map((initiative, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Completed</Badge>
                        <Badge variant="outline">{initiative.category}</Badge>
                      </div>
                      <CardTitle>{initiative.title}</CardTitle>
                      <CardDescription>{initiative.description}</CardDescription>
                    </div>
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-green-100">
                      <CheckCircle2Icon className="h-5 w-5 text-green-600" />
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">{initiative.completion}</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline">View Results</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="proposed" className="mt-6">
          <div className="grid gap-6">
            {[
              {
                title: "Student Entrepreneurship Center",
                description: "Creating a dedicated space for student startups and business ventures",
                category: "Academic Affairs",
                votes: 87,
              },
              {
                title: "International Student Support Program",
                description: "Enhanced resources and community building for international students",
                category: "Diversity & Inclusion",
                votes: 65,
              },
              {
                title: "Campus Accessibility Audit",
                description: "Comprehensive review of campus facilities for ADA compliance",
                category: "Campus Infrastructure",
                votes: 52,
              },
              {
                title: "Expanded Intramural Sports",
                description: "Adding new sports and extending hours for recreational facilities",
                category: "Student Life",
                votes: 43,
              },
              {
                title: "Career Mentorship Network",
                description: "Connecting students with alumni in their field of study",
                category: "Academic Affairs",
                votes: 38,
              },
            ].map((initiative, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Proposed</Badge>
                        <Badge variant="outline">{initiative.category}</Badge>
                      </div>
                      <CardTitle>{initiative.title}</CardTitle>
                      <CardDescription>{initiative.description}</CardDescription>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-lg font-bold">{initiative.votes}</span>
                      <span className="text-xs text-muted-foreground">Votes</span>
                    </div>
                  </div>
                </CardHeader>
                <CardFooter className="flex justify-between">
                  <Button variant="outline">Learn More</Button>
                  <Button>Vote</Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
