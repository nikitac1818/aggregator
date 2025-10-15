import { Search, MapPin, Calendar, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function CollegesPage() {
  const colleges = [
    {
      id: 1,
      name: "UVCE (Bangalore University)",
      location: "Bengaluru, KA",
      logo: "/placeholder-logo.png",
      description: "Historic engineering college under Bangalore University with strong alumni network.",
      totalEvents: 24,
      upcomingEvents: 8,
      categories: ["Sports", "Technology", "Academic"],
      website: "uvce.ac.in",
    },
    {
      id: 2,
      name: "BMS College of Engineering",
      location: "Bengaluru, KA",
      logo: "/placeholder-logo.png",
      description: "Premier autonomous engineering institution known for innovation and research.",
      totalEvents: 22,
      upcomingEvents: 7,
      categories: ["Technology", "Academic", "Innovation"],
      website: "bmsce.ac.in",
    },
    {
      id: 3,
      name: "RV College of Engineering",
      location: "Bengaluru, KA",
      logo: "/placeholder-logo.png",
      description: "Renowned engineering college with strong industry connect and student activities.",
      totalEvents: 20,
      upcomingEvents: 6,
      categories: ["Cultural", "Sports", "Academic"],
      website: "rvce.edu.in",
    },
    {
      id: 4,
      name: "MS Ramaiah Institute of Technology",
      location: "Bengaluru, KA",
      logo: "/placeholder-logo.png",
      description: "Leading institute with focus on engineering excellence and entrepreneurship.",
      totalEvents: 18,
      upcomingEvents: 6,
      categories: ["Academic", "Cultural", "Business"],
      website: "msrit.edu",
    },
    {
      id: 5,
      name: "Dayananda Sagar College of Engineering",
      location: "Bengaluru, KA",
      logo: "/placeholder-logo.png",
      description: "Vibrant campus with strong technical clubs and sports culture.",
      totalEvents: 16,
      upcomingEvents: 5,
      categories: ["Cultural", "Academic", "Sports"],
      website: "dayanandasagar.edu/dsce",
    },
    {
      id: 6,
      name: "PES University (RR Campus)",
      location: "Bengaluru, KA",
      logo: "/placeholder-logo.png",
      description: "Deemed-to-be university with active tech communities and events.",
      totalEvents: 15,
      upcomingEvents: 5,
      categories: ["Technology", "Academic", "Research"],
      website: "pes.edu",
    },
    {
      id: 7,
      name: "Jain (Deemed-to-be University) – Faculty of Engineering",
      location: "Bengaluru, KA",
      logo: "/placeholder-logo.png",
      description: "Growing engineering programs with focus on innovation and sports.",
      totalEvents: 12,
      upcomingEvents: 4,
      categories: ["Technology", "Sports", "Cultural"],
      website: "jainuniversity.ac.in",
    },
    {
      id: 8,
      name: "New Horizon College of Engineering",
      location: "Bengaluru, KA",
      logo: "/placeholder-logo.png",
      description: "Active student chapters and frequent hackathons and cultural fests.",
      totalEvents: 14,
      upcomingEvents: 5,
      categories: ["Academic", "Cultural", "Innovation"],
      website: "newhorizonindia.edu/nhce",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold">CampusEvents</h1>
              <div className="hidden md:flex space-x-6">
                <a href="/" className="hover:text-accent transition-colors">
                  Home
                </a>
                <a href="/events" className="hover:text-accent transition-colors">
                  Events
                </a>
                <a href="/colleges" className="text-accent font-semibold">
                  Colleges
                </a>
                <a href="/architecture" className="hover:text-accent transition-colors">
                  About
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="secondary" size="sm">
                Submit Event
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                Login
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-card py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-foreground mb-4">College Directory</h2>
          <p className="text-xl text-muted-foreground text-pretty">
            Explore participating colleges and their upcoming events
          </p>
        </div>
      </section>

      {/* Search */}
      <section className="py-8 bg-background border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input placeholder="Search colleges..." className="pl-10" />
            </div>
          </div>
        </div>
      </section>

      {/* Colleges Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {colleges.map((college) => (
              <Card key={college.id} className="hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader className="text-center">
                  <Avatar className="h-20 w-20 mx-auto mb-4">
                    <AvatarImage src={college.logo || "/placeholder.svg"} alt={college.name} />
                    <AvatarFallback className="text-lg">
                      {college.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </AvatarFallback>
                  </Avatar>
                  <CardTitle className="text-lg text-balance">{college.name}</CardTitle>
                  <CardDescription className="flex items-center justify-center text-sm">
                    <MapPin className="h-4 w-4 mr-1" />
                    {college.location}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground mb-4 text-pretty">{college.description}</p>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Events:</span>
                      <span className="font-semibold">{college.totalEvents}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Upcoming:</span>
                      <span className="font-semibold text-accent">{college.upcomingEvents}</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <div className="flex flex-wrap gap-1">
                      {college.categories.map((category) => (
                        <Badge key={category} variant="secondary" className="text-xs">
                          {category}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1" size="sm" asChild>
                      <a href="/events">
                        <Calendar className="h-4 w-4 mr-2" />
                        View Events
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={`https://${college.website}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Open college website"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">Network Statistics</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div className="bg-background p-6 rounded-lg">
              <div className="text-3xl font-bold text-primary mb-2">150+</div>
              <div className="text-muted-foreground">Partner Colleges</div>
            </div>
            <div className="bg-background p-6 rounded-lg">
              <div className="text-3xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">Active Events</div>
            </div>
            <div className="bg-background p-6 rounded-lg">
              <div className="text-3xl font-bold text-primary mb-2">25K+</div>
              <div className="text-muted-foreground">Student Members</div>
            </div>
            <div className="bg-background p-6 rounded-lg">
              <div className="text-3xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">Event Categories</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
