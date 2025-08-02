"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { CheckCircle2Icon, MailIcon, MapPinIcon, PhoneIcon } from "lucide-react"

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would handle form submission here
    setSubmitted(true)
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Contact & Get Involved</h1>
        <p className="text-xl text-muted-foreground">
          Reach out to SGA with questions, concerns, or to find ways to get involved on campus.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>How to reach the Student Government Association</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-2 rounded-full">
                  <MapPinIcon className="h-5 w-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-medium">Office Location</h3>
                  <p className="text-sm text-muted-foreground">Busch Student Center, Room 256</p>
                  <p className="text-sm text-muted-foreground">Saint Louis University</p>
                  <p className="text-sm text-muted-foreground">20 N Grand Blvd, St. Louis, MO 63103</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-2 rounded-full">
                  <MailIcon className="h-5 w-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-medium">Email</h3>
                  <p className="text-sm text-muted-foreground">
                    General Inquiries:{" "}
                    <a href="mailto:sga@slu.edu" className="text-blue-600 hover:underline">
                      sga@slu.edu
                    </a>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    President:{" "}
                    <a href="mailto:sgapresident@slu.edu" className="text-blue-600 hover:underline">
                      sgapresident@slu.edu
                    </a>
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Vice President:{" "}
                    <a href="mailto:sgavp@slu.edu" className="text-blue-600 hover:underline">
                      sgavp@slu.edu
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-2 rounded-full">
                  <PhoneIcon className="h-5 w-5 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-medium">Phone</h3>
                  <p className="text-sm text-muted-foreground">Office: (314) 555-1234</p>
                  <p className="text-sm text-muted-foreground">Hours: Monday-Friday, 9:00 AM - 5:00 PM</p>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <div className="w-full space-y-4">
                <h3 className="font-medium">Office Hours</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <p className="font-medium">Monday - Thursday</p>
                    <p className="text-muted-foreground">9:00 AM - 5:00 PM</p>
                  </div>
                  <div>
                    <p className="font-medium">Friday</p>
                    <p className="text-muted-foreground">9:00 AM - 3:00 PM</p>
                  </div>
                  <div>
                    <p className="font-medium">Saturday</p>
                    <p className="text-muted-foreground">Closed</p>
                  </div>
                  <div>
                    <p className="font-medium">Sunday</p>
                    <p className="text-muted-foreground">Closed</p>
                  </div>
                </div>
              </div>
            </CardFooter>
          </Card>
        </div>

        <div>
          {submitted ? (
            <Card>
              <CardHeader className="text-center">
                <div className="mx-auto w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4">
                  <CheckCircle2Icon className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle>Message Sent!</CardTitle>
                <CardDescription>
                  Thank you for reaching out to the Student Government Association. We&apos;ll get back to you as soon as
                  possible.
                </CardDescription>
              </CardHeader>
              <CardContent className="text-center">
                <p className="text-muted-foreground">A confirmation email has been sent to your email address.</p>
              </CardContent>
              <CardFooter className="flex justify-center">
                <Button onClick={() => setSubmitted(false)}>Send Another Message</Button>
              </CardFooter>
            </Card>
          ) : (
            <Card>
              <CardHeader>
                <CardTitle>Get in Touch</CardTitle>
                <CardDescription>Send us a message or inquiry</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="first-name">First name</Label>
                      <Input id="first-name" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="last-name">Last name</Label>
                      <Input id="last-name" required />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" required />
                  </div>

                  <div className="space-y-2">
                    <Label>I am a:</Label>
                    <RadioGroup defaultValue="student" className="flex space-x-4">
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="student" id="student" />
                        <Label htmlFor="student">Student</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="faculty" id="faculty" />
                        <Label htmlFor="faculty">Faculty/Staff</Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="other" id="other" />
                        <Label htmlFor="other">Other</Label>
                      </div>
                    </RadioGroup>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="topic">Topic</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select a topic" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="general">General Inquiry</SelectItem>
                        <SelectItem value="involvement">Getting Involved</SelectItem>
                        <SelectItem value="funding">Funding Request</SelectItem>
                        <SelectItem value="concern">Student Concern</SelectItem>
                        <SelectItem value="feedback">Feedback</SelectItem>
                        <SelectItem value="other">Other</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea id="message" rows={5} required />
                  </div>

                  <Button type="submit" className="w-full">
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto mt-16">
        <h2 className="text-2xl font-bold text-center mb-8">Ways to Get Involved</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Join Student Senate</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Run for a position as a senator representing your college. Elections are held at the beginning of each
                academic year.
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full bg-transparent">
                Learn About Elections
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Join a Committee</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                Serve on one of our standing committees focused on specific areas like academic affairs, student life,
                or diversity and inclusion.
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full bg-transparent">
                View Committees
              </Button>
            </CardFooter>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Attend Meetings</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">
                All general assembly meetings are open to the student body. Come share your ideas and concerns with your
                representatives.
              </p>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full bg-transparent">
                Meeting Schedule
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  )
}
