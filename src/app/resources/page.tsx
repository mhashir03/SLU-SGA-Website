import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { FileTextIcon, DownloadIcon, SearchIcon, FileIcon, FolderIcon } from "lucide-react"

export default function ResourcesPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Student Resources</h1>
        <p className="text-xl text-muted-foreground">
          Access forms, guidelines, and helpful information for SLU students and organizations.
        </p>
      </div>

      <div className="max-w-4xl mx-auto mb-8">
        <div className="relative">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input placeholder="Search resources..." className="pl-10" />
        </div>
      </div>

      <Tabs defaultValue="forms" className="max-w-4xl mx-auto">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="forms">Forms</TabsTrigger>
          <TabsTrigger value="funding">Funding</TabsTrigger>
          <TabsTrigger value="documents">Documents</TabsTrigger>
          <TabsTrigger value="guides">Guides</TabsTrigger>
        </TabsList>

        <TabsContent value="forms" className="mt-6">
          <div className="grid gap-6">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Common Forms</h2>
              <Button variant="outline" size="sm">
                <FolderIcon className="mr-2 h-4 w-4" />
                View All Forms
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  title: "Event Registration Form",
                  description: "Required for all student organization events",
                  updated: "Updated May 1, 2025",
                  icon: <FileTextIcon className="h-8 w-8 text-blue-500" />,
                },
                {
                  title: "Room Reservation Request",
                  description: "Reserve campus spaces for meetings and events",
                  updated: "Updated April 15, 2025",
                  icon: <FileTextIcon className="h-8 w-8 text-green-500" />,
                },
                {
                  title: "New Student Organization Application",
                  description: "Register a new student group on campus",
                  updated: "Updated March 20, 2025",
                  icon: <FileTextIcon className="h-8 w-8 text-purple-500" />,
                },
                {
                  title: "Travel Authorization Form",
                  description: "Required for student organization travel",
                  updated: "Updated February 10, 2025",
                  icon: <FileTextIcon className="h-8 w-8 text-orange-500" />,
                },
              ].map((form, index) => (
                <Card key={index}>
                  <CardHeader className="flex flex-row items-start gap-4 space-y-0 pb-2">
                    {form.icon}
                    <div className="space-y-1">
                      <CardTitle>{form.title}</CardTitle>
                      <CardDescription>{form.description}</CardDescription>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-xs text-muted-foreground">{form.updated}</p>
                  </CardContent>
                  <CardFooter>
                    <Button variant="outline" className="w-full bg-transparent">
                      <DownloadIcon className="mr-2 h-4 w-4" />
                      Download
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="funding" className="mt-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Funding Resources</CardTitle>
                <CardDescription>Information about requesting and managing SGA funding</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="prose max-w-none">
                  <h3>Funding Guidelines</h3>
                  <p>
                    The Student Government Association allocates funds to recognized student organizations for events,
                    programs, and initiatives that benefit the SLU community. All funding requests must adhere to
                    university policies and SGA funding guidelines.
                  </p>

                  <h3>Funding Categories</h3>
                  <ul>
                    <li>
                      <strong>Annual Budget Allocation:</strong> Submitted at the beginning of each academic year
                    </li>
                    <li>
                      <strong>Supplemental Funding:</strong> Available throughout the year for unexpected expenses
                    </li>
                    <li>
                      <strong>Conference Funding:</strong> Support for attending professional conferences
                    </li>
                    <li>
                      <strong>Special Initiative Funding:</strong> For collaborative projects between organizations
                    </li>
                  </ul>

                  <h3>Important Dates</h3>
                  <ul>
                    <li>Annual Budget Requests Due: April 1, 2025</li>
                    <li>Fall Supplemental Funding Deadline: September 15, 2025</li>
                    <li>Spring Supplemental Funding Deadline: February 15, 2026</li>
                  </ul>
                </div>
              </CardContent>
              <CardFooter className="flex flex-col items-start gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                  <Button asChild>
                    <Link href="/resources/funding/request">Submit Funding Request</Link>
                  </Button>
                  <Button variant="outline">
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Download Funding Guidelines
                  </Button>
                </div>
              </CardFooter>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <CardHeader>
                  <CardTitle>Budget Request Form</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    Annual budget request form for recognized student organizations.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full bg-transparent">
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Expense Report</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">Required for reimbursement of approved expenses.</p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full bg-transparent">
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Funding Appeal Form</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    For appealing funding decisions made by the Finance Committee.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full bg-transparent">
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Download
                  </Button>
                </CardFooter>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="documents" className="mt-6">
          <div className="grid gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Governing Documents</CardTitle>
                <CardDescription>Official SGA documents and records</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <FileIcon className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">SGA Constitution</p>
                        <p className="text-xs text-muted-foreground">Last updated: March 2025</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <DownloadIcon className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <FileIcon className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">SGA Bylaws</p>
                        <p className="text-xs text-muted-foreground">Last updated: April 2025</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <DownloadIcon className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <FileIcon className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Election Code</p>
                        <p className="text-xs text-muted-foreground">Last updated: February 2025</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <DownloadIcon className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <FileIcon className="h-5 w-5 text-blue-600" />
                      <div>
                        <p className="font-medium">Funding Guidelines</p>
                        <p className="text-xs text-muted-foreground">Last updated: January 2025</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <DownloadIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Meeting Minutes</CardTitle>
                <CardDescription>Records of SGA meetings and proceedings</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <FileIcon className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium">General Assembly - May 11, 2025</p>
                        <p className="text-xs text-muted-foreground">Approved on May 25, 2025</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <DownloadIcon className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <FileIcon className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium">General Assembly - April 27, 2025</p>
                        <p className="text-xs text-muted-foreground">Approved on May 11, 2025</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <DownloadIcon className="h-4 w-4" />
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-3 border rounded-lg hover:bg-muted/50">
                    <div className="flex items-center gap-3">
                      <FileIcon className="h-5 w-5 text-green-600" />
                      <div>
                        <p className="font-medium">General Assembly - April 13, 2025</p>
                        <p className="text-xs text-muted-foreground">Approved on April 27, 2025</p>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <DownloadIcon className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full bg-transparent">
                  View All Meeting Minutes
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="guides" className="mt-6">
          <div className="grid gap-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Student Organization Handbook</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Comprehensive guide for starting and managing a student organization at SLU. Includes policies,
                    procedures, and best practices.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full bg-transparent">
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Download Handbook
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Event Planning Guide</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Step-by-step instructions for planning successful events on campus. Includes timelines, checklists,
                    and resource information.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full bg-transparent">
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Download Guide
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Funding Request Tutorial</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Detailed instructions for submitting funding requests to SGA. Includes examples and tips for
                    successful applications.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full bg-transparent">
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Download Tutorial
                  </Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Leadership Development Resources</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground">
                    Resources for developing leadership skills and effectively managing student organizations. Includes
                    workshops, training opportunities, and best practices.
                  </p>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full bg-transparent">
                    <DownloadIcon className="mr-2 h-4 w-4" />
                    Download Resources
                  </Button>
                </CardFooter>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-2">How do I start a new student organization?</h3>
                    <p className="text-sm text-muted-foreground">
                      To start a new student organization, you need to complete the New Student Organization
                      Application, find a faculty advisor, draft a constitution, and have at least 10 interested
                      members. Submit all materials to SGA for review and approval.
                    </p>
                  </div>

                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-2">When are SGA elections held?</h3>
                    <p className="text-sm text-muted-foreground">
                      SGA elections for executive positions are held in April of each academic year. Senate elections
                      for college representatives are held in September. Special elections may be held as needed to fill
                      vacancies.
                    </p>
                  </div>

                  <div className="border-b pb-4">
                    <h3 className="font-medium mb-2">How can I request funding for my student organization?</h3>
                    <p className="text-sm text-muted-foreground">
                      Recognized student organizations can request funding by submitting a Budget Request Form to the
                      SGA Finance Committee. Annual budget requests are due in April, while supplemental funding
                      requests can be submitted throughout the academic year.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-medium mb-2">How do I reserve a room for my organization&apos;s meeting?</h3>
                    <p className="text-sm text-muted-foreground">
                      Room reservations can be made through the Room Reservation Request form available on this page.
                      Requests should be submitted at least two weeks in advance. For large events, please submit
                      requests at least one month in advance.
                    </p>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full bg-transparent">
                  View All FAQs
                </Button>
              </CardFooter>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
