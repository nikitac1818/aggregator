import { Search, Calendar, MapPin, Users, Filter, Grid, List } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function EventsPage() {
  const events = [
    {
      id: 1,
      title: "Inter-College Basketball Championship",
      college: "UVCE (Bangalore University)",
      date: "March 15, 2024",
      time: "2:00 PM",
      location: "Main Sports Complex",
      category: "Sports",
      attendees: 245,
      description: "Annual basketball championship featuring top college teams from across the region.",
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
      description: "48-hour hackathon focused on AI and machine learning innovations.",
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
      description: "Outdoor music festival featuring student bands and local artists.",
      image: "/music-festival-college-spring-outdoor.jpg",
    },
    {
      id: 4,
      title: "Entrepreneurship Workshop",
      college: "PES University (RR Campus)",
      date: "March 25, 2024",
      time: "1:00 PM",
      location: "Baker Library",
      category: "Academic",
      attendees: 95,
      description: "Learn from successful entrepreneurs about starting your own business.",
      image: "/placeholder-pbjc1.png",
    },
    {
      id: 5,
      title: "Art Exhibition Opening",
      college: "Dayananda Sagar College of Engineering",
      date: "March 28, 2024",
      time: "7:00 PM",
      location: "Green Hall Gallery",
      category: "Cultural",
      attendees: 150,
      description: "Showcase of contemporary student artwork and installations.",
      image: "/art-exhibition-gallery-contemporary-students.jpg",
    },
    {
      id: 6,
      title: "Soccer Tournament Finals",
      college: "MS Ramaiah Institute of Technology",
      date: "March 30, 2024",
      time: "3:00 PM",
      location: "Roberts Stadium",
      category: "Sports",
      attendees: 380,
      description: "Championship match of the inter-collegiate soccer tournament.",
      image: "/soccer-tournament-finals-college-stadium.jpg",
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
                <a href="/events" className="text-accent font-semibold">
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
          <h2 className="text-4xl font-bold text-foreground mb-4">All Events</h2>
          <p className="text-xl text-muted-foreground text-pretty">
            Discover amazing events happening across college campuses
          </p>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="py-8 bg-background border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-4 flex-1">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input placeholder="Search events..." className="pl-10" />
              </div>
              <Select>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="sports">Sports</SelectItem>
                  <SelectItem value="cultural">Cultural</SelectItem>
                  <SelectItem value="technology">Technology</SelectItem>
                  <SelectItem value="academic">Academic</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-full sm:w-48">
                  <SelectValue placeholder="College" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Colleges</SelectItem>
                  <SelectItem value="uvce">UVCE (Bangalore University)</SelectItem>
                  <SelectItem value="bmsce">BMS College of Engineering</SelectItem>
                  <SelectItem value="rvce">RV College of Engineering</SelectItem>
                  <SelectItem value="msrit">MS Ramaiah Institute of Technology</SelectItem>
                  <SelectItem value="dsce">Dayananda Sagar College of Engineering</SelectItem>
                  <SelectItem value="pesu">PES University (RR Campus)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Filter className="h-4 w-4 mr-2" />
                More Filters
              </Button>
              <div className="flex border rounded-md">
                <Button variant="ghost" size="sm" className="rounded-r-none">
                  <Grid className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="rounded-l-none">
                  <List className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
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
                  <p className="text-sm text-muted-foreground mb-4 text-pretty">{event.description}</p>
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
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
                  <Button className="w-full" size="sm" asChild>
                    <a href="/events">View Details & RSVP</a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Events
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
