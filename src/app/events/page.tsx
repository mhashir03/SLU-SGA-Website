import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CalendarIcon, MapPinIcon, ClockIcon } from "lucide-react"

export default function EventsPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Events & Meetings</h1>
        <p className="text-xl text-muted-foreground">
          Stay updated on SGA meetings, forums, and events happening across campus.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        <div className="lg:col-span-2">
          <Tabs defaultValue="upcoming" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="meetings">Meetings</TabsTrigger>
              <TabsTrigger value="past">Past Events</TabsTrigger>
            </TabsList>

            <TabsContent value="upcoming" className="mt-6">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100">Meeting</Badge>
                        </div>
                        <CardTitle className="text-xl">General Assembly Meeting</CardTitle>
                        <CardDescription>Bi-weekly general assembly meeting open to all students</CardDescription>
                      </div>
                      <div className="text-center bg-blue-50 px-3 py-2 rounded-md">
                        <div className="text-sm font-medium text-blue-700">MAY</div>
                        <div className="text-2xl font-bold text-blue-800">25</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="flex items-center gap-2 text-sm">
                        <ClockIcon className="h-4 w-4 text-muted-foreground" />
                        <span>6:00 PM - 7:30 PM</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPinIcon className="h-4 w-4 text-muted-foreground" />
                        <span>Busch Student Center, Room 250</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Join us for our bi-weekly general assembly meeting where we discuss ongoing initiatives, vote on
                        proposals, and hear from student organizations. All students are welcome to attend and
                        participate.
                      </p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Add to Calendar</Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100">Town Hall</Badge>
                        </div>
                        <CardTitle className="text-xl">Student Town Hall</CardTitle>
                        <CardDescription>Open forum with university administration</CardDescription>
                      </div>
                      <div className="text-center bg-purple-50 px-3 py-2 rounded-md">
                        <div className="text-sm font-medium text-purple-700">JUN</div>
                        <div className="text-2xl font-bold text-purple-800">02</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="flex items-center gap-2 text-sm">
                        <ClockIcon className="h-4 w-4 text-muted-foreground" />
                        <span>5:30 PM - 7:00 PM</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPinIcon className="h-4 w-4 text-muted-foreground" />
                        <span>Tegeler Hall Auditorium</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        An open forum with university administration to discuss campus dining options, meal plan changes,
                        and student feedback on food services. Come voice your concerns and suggestions.
                      </p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Add to Calendar</Button>
                  </CardFooter>
                </Card>

                <Card>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Celebration</Badge>
                        </div>
                        <CardTitle className="text-xl">End of Year Celebration</CardTitle>
                        <CardDescription>Celebrate the academic year with food and activities</CardDescription>
                      </div>
                      <div className="text-center bg-green-50 px-3 py-2 rounded-md">
                        <div className="text-sm font-medium text-green-700">JUN</div>
                        <div className="text-2xl font-bold text-green-800">10</div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid gap-4">
                      <div className="flex items-center gap-2 text-sm">
                        <ClockIcon className="h-4 w-4 text-muted-foreground" />
                        <span>7:00 PM - 10:00 PM</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <MapPinIcon className="h-4 w-4 text-muted-foreground" />
                        <span>University Quad</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Join us for our end-of-year celebration with food, music, games, and activities. All students are
                        welcome to attend this free event to celebrate another successful academic year.
                      </p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button className="w-full">Add to Calendar</Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="meetings" className="mt-6">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Regular Meeting Schedule</CardTitle>
                    <CardDescription>SGA meetings are held regularly throughout the semester</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="border-l-4 border-blue-500 pl-4">
                      <h3 className="font-semibold">General Assembly Meetings</h3>
                      <p className="text-sm text-muted-foreground">Every other Wednesday at 6:00 PM</p>
                      <p className="text-sm text-muted-foreground">Busch Student Center, Room 250</p>
                    </div>
                    <div className="border-l-4 border-purple-500 pl-4">
                      <h3 className="font-semibold">Executive Board Meetings</h3>
                      <p className="text-sm text-muted-foreground">Every Monday at 5:00 PM</p>
                      <p className="text-sm text-muted-foreground">SGA Office, BSC 333</p>
                    </div>
                    <div className="border-l-4 border-green-500 pl-4">
                      <h3 className="font-semibold">Committee Meetings</h3>
                      <p className="text-sm text-muted-foreground">Various times - check committee pages</p>
                      <p className="text-sm text-muted-foreground">Locations vary by committee</p>
                    </div>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      Subscribe to Meeting Calendar
                    </Button>
                  </CardFooter>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="past" className="mt-6">
              <div className="grid gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Spring 2025 Highlights</CardTitle>
                    <CardDescription>Recent events and accomplishments</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex justify-between items-start p-4 border rounded-lg">
                      <div>
                        <h3 className="font-semibold">Mental Health Awareness Week</h3>
                        <p className="text-sm text-muted-foreground">April 15-19, 2025</p>
                        <p className="text-sm">Successfully hosted workshops and resource fairs</p>
                      </div>
                      <Badge variant="secondary">Completed</Badge>
                    </div>
                    <div className="flex justify-between items-start p-4 border rounded-lg">
                      <div>
                        <h3 className="font-semibold">Spring Elections</h3>
                        <p className="text-sm text-muted-foreground">March 20-22, 2025</p>
                        <p className="text-sm">Record voter turnout of 68% student participation</p>
                      </div>
                      <Badge variant="secondary">Completed</Badge>
                    </div>
                    <div className="flex justify-between items-start p-4 border rounded-lg">
                      <div>
                        <h3 className="font-semibold">Campus Sustainability Forum</h3>
                        <p className="text-sm text-muted-foreground">February 14, 2025</p>
                        <p className="text-sm">Launched new recycling and energy conservation initiatives</p>
                      </div>
                      <Badge variant="secondary">Completed</Badge>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Quick Calendar</CardTitle>
              <CardDescription>Upcoming SGA events at a glance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="text-center p-4 border rounded-lg bg-blue-50">
                  <div className="text-sm font-medium text-blue-700 mb-1">CURRENT MONTH</div>
                  <div className="text-2xl font-bold text-blue-800">May 2025</div>
                </div>
                
                <div className="space-y-3">
                  <h3 className="text-sm font-medium">Upcoming Events</h3>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm p-2 rounded border-l-4 border-blue-500 bg-blue-50">
                      <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                      <div>
                        <div className="font-medium">May 25</div>
                        <div className="text-muted-foreground">General Assembly</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm p-2 rounded border-l-4 border-purple-500 bg-purple-50">
                      <div className="w-3 h-3 rounded-full bg-purple-500"></div>
                      <div>
                        <div className="font-medium">Jun 2</div>
                        <div className="text-muted-foreground">Student Town Hall</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm p-2 rounded border-l-4 border-green-500 bg-green-50">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <div>
                        <div className="font-medium">Jun 10</div>
                        <div className="text-muted-foreground">End of Year Celebration</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-sm p-2 rounded border-l-4 border-orange-500 bg-orange-50">
                      <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                      <div>
                        <div className="font-medium">Jun 15</div>
                        <div className="text-muted-foreground">Committee Training</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                <CalendarIcon className="mr-2 h-4 w-4" />
                Subscribe to Calendar
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
