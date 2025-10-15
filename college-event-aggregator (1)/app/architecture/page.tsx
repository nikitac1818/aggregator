import ArchitectureDiagram from "@/components/architecture-diagram"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Download } from "lucide-react"
import Link from "next/link"

export default function ArchitecturePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-primary text-primary-foreground shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-8">
              <h1 className="text-xl font-bold">CampusEvents</h1>
              <div className="hidden md:flex space-x-6">
                <Link href="/" className="hover:text-accent transition-colors">
                  Home
                </Link>
                <Link href="/events" className="hover:text-accent transition-colors">
                  Events
                </Link>
                <Link href="/colleges" className="hover:text-accent transition-colors">
                  Colleges
                </Link>
                <Link href="/architecture" className="text-accent font-medium">
                  Architecture
                </Link>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                size="sm"
                className="text-primary-foreground border-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                <Download className="h-4 w-4 mr-2" />
                Export Diagram
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-accent text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center mb-6">
            <Link href="/">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 mr-4">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Button>
            </Link>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-balance">System Architecture</h1>
          <p className="text-xl opacity-90 text-pretty max-w-3xl">
            Comprehensive overview of the College Event Aggregator platform architecture, showcasing the layered
            approach from user interface to data storage.
          </p>
        </div>
      </section>

      {/* Architecture Diagram */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ArchitectureDiagram />

          {/* Architecture Description */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-3 text-primary">User Interface Layer</h3>
              <p className="text-sm text-muted-foreground">
                Responsive web interface serving students, event organizers, and college administrators with role-based
                access and mobile-optimized design.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-3 text-accent">Frontend Layer</h3>
              <p className="text-sm text-muted-foreground">
                Next.js 14 with React 18, TypeScript, Tailwind CSS, and Shadcn/ui components providing a modern,
                performant user experience.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-3 text-secondary">API Layer</h3>
              <p className="text-sm text-muted-foreground">
                RESTful API endpoints built with Next.js API routes handling events, colleges, authentication, search,
                and analytics operations.
              </p>
            </div>

            <div className="bg-card p-6 rounded-lg border">
              <h3 className="text-lg font-semibold mb-3 text-chart-2">Data Layer</h3>
              <p className="text-sm text-muted-foreground">
                Scalable data storage with future Supabase integration, file storage for media, caching for performance,
                and external API integrations.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
