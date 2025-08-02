import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function LeadershipPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Student Government Leadership</h1>
        <p className="text-xl text-muted-foreground">
          Meet the dedicated students who represent your interests and work to improve campus life at Saint Louis
          University.
        </p>
      </div>

      <Tabs defaultValue="executive" className="max-w-4xl mx-auto">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="executive">Executive</TabsTrigger>
          <TabsTrigger value="senate">Senate</TabsTrigger>
          <TabsTrigger value="committees">Committees</TabsTrigger>
          <TabsTrigger value="judicial">Judicial</TabsTrigger>
        </TabsList>

        <TabsContent value="executive" className="mt-6" id="executive">
          <div className="grid gap-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Executive Board</h2>
              <p className="text-muted-foreground">
                The Executive Board oversees the daily operations of SGA and represents the student body to university
                administration.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <Card className="overflow-hidden">
                <div className="aspect-[3/2] relative">
                  <img
                    src="/placeholder.svg?height=300&width=450"
                    alt="SGA President"
                    className="object-cover w-full h-full"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Michael Johnson</CardTitle>
                  <CardDescription>President</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Michael is a senior studying Political Science and Business Administration. He previously served as
                    a College of Arts & Sciences Senator for two years.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Email:</strong> michael.johnson@slu.edu
                    </div>
                    <div>
                      <strong>Office Hours:</strong> Tuesdays & Thursdays, 2-4 PM
                    </div>
                    <div>
                      <strong>Platform:</strong> Mental health resources, campus sustainability, student dining options
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <div className="aspect-[3/2] relative">
                  <img
                    src="/placeholder.svg?height=300&width=450"
                    alt="SGA Vice President"
                    className="object-cover w-full h-full"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Sarah Chen</CardTitle>
                  <CardDescription>Vice President</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Sarah is a junior majoring in Public Health with a minor in Spanish. She has been active in SGA
                    since her freshman year and chairs the Student Life Committee.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Email:</strong> sarah.chen@slu.edu
                    </div>
                    <div>
                      <strong>Office Hours:</strong> Mondays & Wednesdays, 1-3 PM
                    </div>
                    <div>
                      <strong>Platform:</strong> Campus accessibility, diversity initiatives, academic support
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <div className="aspect-[3/2] relative">
                  <img
                    src="/placeholder.svg?height=300&width=450"
                    alt="SGA Treasurer"
                    className="object-cover w-full h-full"
                  />
                </div>
                <CardHeader>
                  <CardTitle>David Rodriguez</CardTitle>
                  <CardDescription>Treasurer</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    David is a sophomore studying Accounting and Finance. He brings extensive experience in budget
                    management from his role as treasurer of the Business Students Association.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Email:</strong> david.rodriguez@slu.edu
                    </div>
                    <div>
                      <strong>Office Hours:</strong> Fridays, 10 AM-12 PM
                    </div>
                    <div>
                      <strong>Platform:</strong> Financial transparency, student organization funding, budget efficiency
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="overflow-hidden">
                <div className="aspect-[3/2] relative">
                  <img
                    src="/placeholder.svg?height=300&width=450"
                    alt="SGA Secretary"
                    className="object-cover w-full h-full"
                  />
                </div>
                <CardHeader>
                  <CardTitle>Emily Thompson</CardTitle>
                  <CardDescription>Secretary</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Emily is a junior studying Communications with a focus on Public Relations. She previously served
                    as Communications Chair and has organized numerous student engagement events.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Email:</strong> emily.thompson@slu.edu
                    </div>
                    <div>
                      <strong>Office Hours:</strong> Tuesdays, 11 AM-1 PM
                    </div>
                    <div>
                      <strong>Platform:</strong> Student communication, event planning, campus traditions
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="senate" className="mt-6" id="senate">
          <div className="grid gap-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Student Senate</h2>
              <p className="text-muted-foreground">
                Senators represent students from each college and school, bringing diverse perspectives to SGA
                decision-making.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" />
                      <AvatarFallback>JK</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">Jessica Kim</div>
                      <div className="text-sm text-muted-foreground">College of Arts & Sciences</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-2">Senior, Biology Major</p>
                  <p className="text-sm text-muted-foreground">
                    Focused on pre-med student resources and research opportunities.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" />
                      <AvatarFallback>MB</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">Marcus Brown</div>
                      <div className="text-sm text-muted-foreground">School of Business</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-2">Junior, Entrepreneurship Major</p>
                  <p className="text-sm text-muted-foreground">
                    Advocating for startup incubator programs and networking events.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" />
                      <AvatarFallback>AG</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">Anna Garcia</div>
                      <div className="text-sm text-muted-foreground">School of Engineering</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-2">Sophomore, Computer Science Major</p>
                  <p className="text-sm text-muted-foreground">
                    Working on improving campus technology and maker spaces.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" />
                      <AvatarFallback>CW</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">Chris Wilson</div>
                      <div className="text-sm text-muted-foreground">School of Nursing</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-2">Junior, Nursing Major</p>
                  <p className="text-sm text-muted-foreground">
                    Advocating for wellness programs and health services expansion.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" />
                      <AvatarFallback>LP</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">Lisa Patel</div>
                      <div className="text-sm text-muted-foreground">School of Education</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-2">Senior, Elementary Education Major</p>
                  <p className="text-sm text-muted-foreground">
                    Promoting community engagement and service learning opportunities.
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Avatar>
                      <AvatarImage src="/placeholder.svg?height=40&width=40" />
                      <AvatarFallback>RJ</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-semibold">Robert Jackson</div>
                      <div className="text-sm text-muted-foreground">School of Law</div>
                    </div>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm mb-2">2L Student</p>
                  <p className="text-sm text-muted-foreground">
                    Focusing on student legal aid and policy advocacy.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="committees" className="mt-6" id="committees">
          <div className="grid gap-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Committees</h2>
              <p className="text-muted-foreground">
                Specialized committees focus on specific areas of student life and campus improvement.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Academic Affairs Committee</CardTitle>
                  <CardDescription>Chair: Dr. Martinez • 8 Members</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Focuses on curriculum development, academic policies, library resources, and study abroad programs.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Meeting Schedule:</strong> Bi-weekly Mondays, 3:00 PM
                    </div>
                    <div>
                      <strong>Current Projects:</strong> Online course evaluation system, extended library hours
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Student Life Committee</CardTitle>
                  <CardDescription>Chair: Sarah Chen • 10 Members</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Addresses campus housing, dining services, recreational activities, and student wellness programs.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Meeting Schedule:</strong> Weekly Wednesdays, 4:00 PM
                    </div>
                    <div>
                      <strong>Current Projects:</strong> Mental health awareness week, campus food options survey
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Finance Committee</CardTitle>
                  <CardDescription>Chair: David Rodriguez • 6 Members</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Manages SGA budget, reviews funding requests from student organizations, and oversees financial
                    policies.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Meeting Schedule:</strong> Weekly Fridays, 2:00 PM
                    </div>
                    <div>
                      <strong>Current Projects:</strong> Budget transparency initiative, funding application streamlining
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Campus Safety Committee</CardTitle>
                  <CardDescription>Chair: Officer Johnson • 7 Members</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Works with campus security to improve safety measures, emergency procedures, and campus lighting.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Meeting Schedule:</strong> Monthly, First Tuesday, 5:00 PM
                    </div>
                    <div>
                      <strong>Current Projects:</strong> Emergency alert system upgrade, self-defense workshops
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Sustainability Committee</CardTitle>
                  <CardDescription>Chair: Prof. Green • 9 Members</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Promotes environmental initiatives, waste reduction programs, and sustainable campus practices.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Meeting Schedule:</strong> Bi-weekly Thursdays, 3:30 PM
                    </div>
                    <div>
                      <strong>Current Projects:</strong> Campus recycling expansion, solar panel installation proposal
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Technology Committee</CardTitle>
                  <CardDescription>Chair: Anna Garcia • 5 Members</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="mb-4">
                    Enhances campus technology infrastructure, WiFi improvements, and digital learning resources.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Meeting Schedule:</strong> Weekly Tuesdays, 6:00 PM
                    </div>
                    <div>
                      <strong>Current Projects:</strong> Campus WiFi upgrade, study space technology installation
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="judicial" className="mt-6" id="judicial">
          <div className="grid gap-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold mb-2">Judicial Board</h2>
              <p className="text-muted-foreground">
                The Judicial Board interprets the SGA constitution and bylaws, ensuring fair governance and resolving
                constitutional disputes.
              </p>
            </div>

            <div className="max-w-2xl mx-auto">
              <Card>
                <CardHeader>
                  <CardTitle>Chief Justice</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 mb-4">
                    <Avatar className="h-16 w-16">
                      <AvatarImage src="/placeholder.svg?height=64&width=64" />
                      <AvatarFallback>AF</AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="text-lg font-semibold">Alex Foster</h3>
                      <p className="text-muted-foreground">Senior, Political Science & Pre-Law</p>
                    </div>
                  </div>
                  <p className="mb-4">
                    Alex leads the Judicial Board in interpreting constitutional matters and ensuring SGA operates
                    within its founding principles. They have extensive experience in student judicial processes and
                    constitutional law.
                  </p>
                  <div className="space-y-2 text-sm">
                    <div>
                      <strong>Email:</strong> alex.foster@slu.edu
                    </div>
                    <div>
                      <strong>Office Hours:</strong> By appointment
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="mt-8 space-y-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Associate Justices</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src="/placeholder.svg?height=40&width=40" />
                        <AvatarFallback>MO</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold">Maria Ortiz</div>
                        <div className="text-sm text-muted-foreground">Junior, Philosophy & Legal Studies</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src="/placeholder.svg?height=40&width=40" />
                        <AvatarFallback>JL</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold">James Lee</div>
                        <div className="text-sm text-muted-foreground">Sophomore, Criminal Justice</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarImage src="/placeholder.svg?height=40&width=40" />
                        <AvatarFallback>KD</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-semibold">Kiera Davis</div>
                        <div className="text-sm text-muted-foreground">Senior, Public Administration</div>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Responsibilities</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm">
                      <li>• Interpret SGA Constitution and Bylaws</li>
                      <li>• Review and rule on constitutional challenges</li>
                      <li>• Oversee SGA election disputes and violations</li>
                      <li>• Provide constitutional guidance to SGA leadership</li>
                      <li>• Conduct judicial hearings as needed</li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
