import { Search, Calendar, MapPin, Users, Filter, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function HomePage() {
  const featuredEvents = [
    {
      id: 1,
      title: "Inter-College Basketball Championship",
      college: "UVCE (Bangalore University)",
      date: "March 15, 2024",
      time: "2:00 PM",
      location: "Main Sports Complex",
      category: "Sports",
      attendees: 245,
      image: "/placeholder-87r3p.png",
    },
    {
      id: 2,
      title: "Tech Innovation Hackathon",
      college: "BMS College of Engineering",
      date: "March 18, 2024",
      time: "9:00 AM",
      location: "Computer Science Building",
      category: "Technology",
      attendees: 180,
      image: "/placeholder-fnasn.png",
    },
    {
      id: 3,
      title: "Spring Music Festival",
      college: "RV College of Engineering",
      date: "March 22, 2024",
      time: "6:00 PM",
      location: "Campus Amphitheater",
      category: "Cultural",
      attendees: 520,
      image: "/music-festival-college-spring-outdoor.jpg",
    },
  ]

  const colleges = [
    { name: "UVCE (Bangalore University)", logo: "/placeholder-logo.png", events: 24 },
    { name: "BMS College of Engineering", logo: "/placeholder-logo.png", events: 22 },
    { name: "RV College of Engineering", logo: "/placeholder-logo.png", events: 20 },
    { name: "MS Ramaiah Institute of Technology", logo: "/placeholder-logo.png", events: 18 },
    { name: "Dayananda Sagar College of Engineering", logo: "/placeholder-logo.png", events: 16 },
    { name: "PES University (RR Campus)", logo: "/placeholder-logo.png", events: 15 },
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
                <a href="/colleges" className="hover:text-accent transition-colors">
                  Colleges
                </a>
                <a href="/architecture" className="hover:text-accent transition-colors">
                  About
                </a>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="secondary" size="sm">
                <Plus className="h-4 w-4 mr-2" />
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

      {/* Hero Section */}
      <section className="relative bg-primary bg-gradient-to-r from-primary to-accent text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-balance text-white">
            Discover Campus Events Near You
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-pretty max-w-3xl mx-auto opacity-90 text-white">
            Connect with your college community through sports, cultural events, hackathons, and more
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-4 bg-white/10 backdrop-blur-sm p-4 rounded-lg">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/70 h-5 w-5" />
                <Input
                  placeholder="Search events, colleges, or categories..."
                  className="pl-10 bg-white/20 border-white/30 text-white placeholder:text-white/70 focus:bg-white/30"
                />
              </div>
              <Button size="lg" className="bg-white text-primary hover:bg-white/90">
                Search Events
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-3xl font-bold text-foreground">Featured Events</h3>
            <Button variant="outline">
              <Filter className="h-4 w-4 mr-2" />
              Filter Events
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredEvents.map((event) => (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-video relative">
                  <img
                    src={event.image || "/placeholder.svg"}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground">{event.category}</Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-lg text-balance">{event.title}</CardTitle>
                  <CardDescription className="text-muted-foreground">{event.college}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {event.date} at {event.time}
                    </div>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-2" />
                      {event.location}
                    </div>
                    <div className="flex items-center">
                      <Users className="h-4 w-4 mr-2" />
                      {event.attendees} attending
                    </div>
                  </div>
                  <Button className="w-full mt-4" size="sm" asChild>
                    <a href="/events">View Details</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Participating Colleges */}
      <section className="py-16 bg-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-center mb-12 text-foreground">Participating Colleges</h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {colleges.map((college) => (
              <Card key={college.name} className="text-center hover:shadow-md transition-shadow cursor-pointer">
                <a href="/colleges" className="block">
                  <CardContent className="p-6">
                    <Avatar className="h-16 w-16 mx-auto mb-4">
                      <AvatarImage src={college.logo || "/placeholder.svg"} alt={college.name} />
                      <AvatarFallback>
                        {college.name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    <h4 className="font-semibold text-sm text-balance mb-2">{college.name}</h4>
                    <p className="text-xs text-muted-foreground">{college.events} events</p>
                  </CardContent>
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-lg opacity-90">Active Events</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-lg opacity-90">Colleges</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">25K+</div>
              <div className="text-lg opacity-90">Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">1M+</div>
              <div className="text-lg opacity-90">Event Views</div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="text-xl font-bold mb-4">CampusEvents</h4>
              <p className="text-sm opacity-80 text-pretty">
                Connecting college communities through amazing events and experiences.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Quick Links</h5>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="/events" className="hover:opacity-100 transition-opacity">
                    Browse Events
                  </a>
                </li>
                <li>
                  <a href="/events" className="hover:opacity-100 transition-opacity">
                    Submit Event
                  </a>
                </li>
                <li>
                  <a href="/colleges" className="hover:opacity-100 transition-opacity">
                    College Directory
                  </a>
                </li>
                <li>
                  <a href="/" className="hover:opacity-100 transition-opacity">
                    Help Center
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Categories</h5>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a href="/events" className="hover:opacity-100 transition-opacity">
                    Sports
                  </a>
                </li>
                <li>
                  <a href="/events" className="hover:opacity-100 transition-opacity">
                    Cultural
                  </a>
                </li>
                <li>
                  <a href="/events" className="hover:opacity-100 transition-opacity">
                    Technology
                  </a>
                </li>
                <li>
                  <a href="/events" className="hover:opacity-100 transition-opacity">
                    Academic
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4">Connect</h5>
              <ul className="space-y-2 text-sm opacity-80">
                <li>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-100 transition-opacity"
                  >
                    Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-100 transition-opacity"
                  >
                    Instagram
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:opacity-100 transition-opacity"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="mailto:contact@example.com" className="hover:opacity-100 transition-opacity">
                    Contact Us
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-background/20 mt-8 pt-8 text-center text-sm opacity-60">
            <p>&copy; 2024 CampusEvents. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
