export default function ArchitectureDiagram() {
  return (
    <div className="w-full max-w-6xl mx-auto p-8 bg-background">
      <h2 className="text-2xl font-bold text-center mb-8 text-foreground">
        College Event Aggregator - System Architecture
      </h2>

      <svg viewBox="0 0 1200 800" className="w-full h-auto border border-border rounded-lg bg-card">
        {/* Background */}
        <rect width="1200" height="800" fill="hsl(var(--card))" />

        {/* Title */}
        <text x="600" y="30" textAnchor="middle" className="text-lg font-bold" fill="hsl(var(--foreground))">
          System Architecture Diagram
        </text>

        {/* User Layer */}
        <rect
          x="50"
          y="80"
          width="1100"
          height="120"
          fill="hsl(var(--primary) / 0.1)"
          stroke="hsl(var(--primary))"
          strokeWidth="2"
          rx="8"
        />
        <text x="600" y="105" textAnchor="middle" className="font-semibold" fill="hsl(var(--primary))">
          User Interface Layer
        </text>

        {/* User Types */}
        <rect
          x="100"
          y="120"
          width="150"
          height="60"
          fill="hsl(var(--primary) / 0.2)"
          stroke="hsl(var(--primary))"
          rx="4"
        />
        <text x="175" y="140" textAnchor="middle" className="text-sm font-medium" fill="hsl(var(--primary))">
          Students
        </text>
        <text x="175" y="155" textAnchor="middle" className="text-xs" fill="hsl(var(--primary))">
          Event Discovery
        </text>
        <text x="175" y="170" textAnchor="middle" className="text-xs" fill="hsl(var(--primary))">
          Registration
        </text>

        <rect
          x="300"
          y="120"
          width="150"
          height="60"
          fill="hsl(var(--primary) / 0.2)"
          stroke="hsl(var(--primary))"
          rx="4"
        />
        <text x="375" y="140" textAnchor="middle" className="text-sm font-medium" fill="hsl(var(--primary))">
          Event Organizers
        </text>
        <text x="375" y="155" textAnchor="middle" className="text-xs" fill="hsl(var(--primary))">
          Event Creation
        </text>
        <text x="375" y="170" textAnchor="middle" className="text-xs" fill="hsl(var(--primary))">
          Management
        </text>

        <rect
          x="500"
          y="120"
          width="150"
          height="60"
          fill="hsl(var(--primary) / 0.2)"
          stroke="hsl(var(--primary))"
          rx="4"
        />
        <text x="575" y="140" textAnchor="middle" className="text-sm font-medium" fill="hsl(var(--primary))">
          College Admin
        </text>
        <text x="575" y="155" textAnchor="middle" className="text-xs" fill="hsl(var(--primary))">
          Analytics
        </text>
        <text x="575" y="170" textAnchor="middle" className="text-xs" fill="hsl(var(--primary))">
          Oversight
        </text>

        <rect
          x="700"
          y="120"
          width="150"
          height="60"
          fill="hsl(var(--primary) / 0.2)"
          stroke="hsl(var(--primary))"
          rx="4"
        />
        <text x="775" y="140" textAnchor="middle" className="text-sm font-medium" fill="hsl(var(--primary))">
          Mobile Users
        </text>
        <text x="775" y="155" textAnchor="middle" className="text-xs" fill="hsl(var(--primary))">
          Responsive
        </text>
        <text x="775" y="170" textAnchor="middle" className="text-xs" fill="hsl(var(--primary))">
          Interface
        </text>

        {/* Arrows from UI to Frontend */}
        <path
          d="M 600 200 L 600 240"
          stroke="hsl(var(--muted-foreground))"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />

        {/* Frontend Layer */}
        <rect
          x="50"
          y="250"
          width="1100"
          height="120"
          fill="hsl(var(--accent) / 0.1)"
          stroke="hsl(var(--accent))"
          strokeWidth="2"
          rx="8"
        />
        <text x="600" y="275" textAnchor="middle" className="font-semibold" fill="hsl(var(--accent))">
          Frontend Layer (Next.js + React)
        </text>

        {/* Frontend Components */}
        <rect
          x="100"
          y="290"
          width="120"
          height="60"
          fill="hsl(var(--accent) / 0.2)"
          stroke="hsl(var(--accent))"
          rx="4"
        />
        <text x="160" y="310" textAnchor="middle" className="text-sm font-medium" fill="hsl(var(--accent))">
          Pages
        </text>
        <text x="160" y="325" textAnchor="middle" className="text-xs" fill="hsl(var(--accent))">
          Home, Events
        </text>
        <text x="160" y="340" textAnchor="middle" className="text-xs" fill="hsl(var(--accent))">
          Colleges, Auth
        </text>

        <rect
          x="250"
          y="290"
          width="120"
          height="60"
          fill="hsl(var(--accent) / 0.2)"
          stroke="hsl(var(--accent))"
          rx="4"
        />
        <text x="310" y="310" textAnchor="middle" className="text-sm font-medium" fill="hsl(var(--accent))">
          Components
        </text>
        <text x="310" y="325" textAnchor="middle" className="text-xs" fill="hsl(var(--accent))">
          Event Cards
        </text>
        <text x="310" y="340" textAnchor="middle" className="text-xs" fill="hsl(var(--accent))">
          Navigation
        </text>

        <rect
          x="400"
          y="290"
          width="120"
          height="60"
          fill="hsl(var(--accent) / 0.2)"
          stroke="hsl(var(--accent))"
          rx="4"
        />
        <text x="460" y="310" textAnchor="middle" className="text-sm font-medium" fill="hsl(var(--accent))">
          State Mgmt
        </text>
        <text x="460" y="325" textAnchor="middle" className="text-xs" fill="hsl(var(--accent))">
          React Hooks
        </text>
        <text x="460" y="340" textAnchor="middle" className="text-xs" fill="hsl(var(--accent))">
          Context API
        </text>

        <rect
          x="550"
          y="290"
          width="120"
          height="60"
          fill="hsl(var(--accent) / 0.2)"
          stroke="hsl(var(--accent))"
          rx="4"
        />
        <text x="610" y="310" textAnchor="middle" className="text-sm font-medium" fill="hsl(var(--accent))">
          Styling
        </text>
        <text x="610" y="325" textAnchor="middle" className="text-xs" fill="hsl(var(--accent))">
          Tailwind CSS
        </text>
        <text x="610" y="340" textAnchor="middle" className="text-xs" fill="hsl(var(--accent))">
          Shadcn/ui
        </text>

        <rect
          x="700"
          y="290"
          width="120"
          height="60"
          fill="hsl(var(--accent) / 0.2)"
          stroke="hsl(var(--accent))"
          rx="4"
        />
        <text x="760" y="310" textAnchor="middle" className="text-sm font-medium" fill="hsl(var(--accent))">
          Routing
        </text>
        <text x="760" y="325" textAnchor="middle" className="text-xs" fill="hsl(var(--accent))">
          App Router
        </text>
        <text x="760" y="340" textAnchor="middle" className="text-xs" fill="hsl(var(--accent))">
          Dynamic Routes
        </text>

        {/* Arrows from Frontend to API */}
        <path
          d="M 600 370 L 600 410"
          stroke="hsl(var(--muted-foreground))"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />

        {/* API Layer */}
        <rect
          x="50"
          y="420"
          width="1100"
          height="100"
          fill="hsl(var(--secondary) / 0.1)"
          stroke="hsl(var(--secondary))"
          strokeWidth="2"
          rx="8"
        />
        <text x="600" y="445" textAnchor="middle" className="font-semibold" fill="hsl(var(--secondary))">
          API Layer (Next.js API Routes)
        </text>

        {/* API Endpoints */}
        <rect
          x="150"
          y="460"
          width="100"
          height="40"
          fill="hsl(var(--secondary) / 0.2)"
          stroke="hsl(var(--secondary))"
          rx="4"
        />
        <text x="200" y="475" textAnchor="middle" className="text-xs font-medium" fill="hsl(var(--secondary))">
          Events API
        </text>
        <text x="200" y="490" textAnchor="middle" className="text-xs" fill="hsl(var(--secondary))">
          CRUD Operations
        </text>

        <rect
          x="300"
          y="460"
          width="100"
          height="40"
          fill="hsl(var(--secondary) / 0.2)"
          stroke="hsl(var(--secondary))"
          rx="4"
        />
        <text x="350" y="475" textAnchor="middle" className="text-xs font-medium" fill="hsl(var(--secondary))">
          Colleges API
        </text>
        <text x="350" y="490" textAnchor="middle" className="text-xs" fill="hsl(var(--secondary))">
          Directory Mgmt
        </text>

        <rect
          x="450"
          y="460"
          width="100"
          height="40"
          fill="hsl(var(--secondary) / 0.2)"
          stroke="hsl(var(--secondary))"
          rx="4"
        />
        <text x="500" y="475" textAnchor="middle" className="text-xs font-medium" fill="hsl(var(--secondary))">
          Auth API
        </text>
        <text x="500" y="490" textAnchor="middle" className="text-xs" fill="hsl(var(--secondary))">
          User Sessions
        </text>

        <rect
          x="600"
          y="460"
          width="100"
          height="40"
          fill="hsl(var(--secondary) / 0.2)"
          stroke="hsl(var(--secondary))"
          rx="4"
        />
        <text x="650" y="475" textAnchor="middle" className="text-xs font-medium" fill="hsl(var(--secondary))">
          Search API
        </text>
        <text x="650" y="490" textAnchor="middle" className="text-xs" fill="hsl(var(--secondary))">
          Filtering
        </text>

        <rect
          x="750"
          y="460"
          width="100"
          height="40"
          fill="hsl(var(--secondary) / 0.2)"
          stroke="hsl(var(--secondary))"
          rx="4"
        />
        <text x="800" y="475" textAnchor="middle" className="text-xs font-medium" fill="hsl(var(--secondary))">
          Analytics API
        </text>
        <text x="800" y="490" textAnchor="middle" className="text-xs" fill="hsl(var(--secondary))">
          Reporting
        </text>

        {/* Arrows from API to Data */}
        <path
          d="M 600 520 L 600 560"
          stroke="hsl(var(--muted-foreground))"
          strokeWidth="2"
          markerEnd="url(#arrowhead)"
        />

        {/* Data Layer */}
        <rect
          x="50"
          y="570"
          width="1100"
          height="100"
          fill="hsl(var(--chart-2) / 0.1)"
          stroke="hsl(var(--chart-2))"
          strokeWidth="2"
          rx="8"
        />
        <text x="600" y="595" textAnchor="middle" className="font-semibold" fill="hsl(var(--chart-2))">
          Data Layer
        </text>

        {/* Data Components */}
        <rect
          x="150"
          y="610"
          width="120"
          height="40"
          fill="hsl(var(--chart-2) / 0.2)"
          stroke="hsl(var(--chart-2))"
          rx="4"
        />
        <text x="210" y="625" textAnchor="middle" className="text-xs font-medium" fill="hsl(var(--chart-2))">
          Database
        </text>
        <text x="210" y="640" textAnchor="middle" className="text-xs" fill="hsl(var(--chart-2))">
          (Future: Supabase)
        </text>

        <rect
          x="300"
          y="610"
          width="120"
          height="40"
          fill="hsl(var(--chart-2) / 0.2)"
          stroke="hsl(var(--chart-2))"
          rx="4"
        />
        <text x="360" y="625" textAnchor="middle" className="text-xs font-medium" fill="hsl(var(--chart-2))">
          File Storage
        </text>
        <text x="360" y="640" textAnchor="middle" className="text-xs" fill="hsl(var(--chart-2))">
          Event Images
        </text>

        <rect
          x="450"
          y="610"
          width="120"
          height="40"
          fill="hsl(var(--chart-2) / 0.2)"
          stroke="hsl(var(--chart-2))"
          rx="4"
        />
        <text x="510" y="625" textAnchor="middle" className="text-xs font-medium" fill="hsl(var(--chart-2))">
          Cache Layer
        </text>
        <text x="510" y="640" textAnchor="middle" className="text-xs" fill="hsl(var(--chart-2))">
          Performance
        </text>

        <rect
          x="600"
          y="610"
          width="120"
          height="40"
          fill="hsl(var(--chart-2) / 0.2)"
          stroke="hsl(var(--chart-2))"
          rx="4"
        />
        <text x="660" y="625" textAnchor="middle" className="text-xs font-medium" fill="hsl(var(--chart-2))">
          External APIs
        </text>
        <text x="660" y="640" textAnchor="middle" className="text-xs" fill="hsl(var(--chart-2))">
          Sports Data
        </text>

        {/* Deployment Info */}
        <rect
          x="50"
          y="700"
          width="1100"
          height="60"
          fill="hsl(var(--muted))"
          stroke="hsl(var(--border))"
          strokeWidth="2"
          rx="8"
        />
        <text x="600" y="720" textAnchor="middle" className="font-semibold" fill="hsl(var(--muted-foreground))">
          Deployment & Infrastructure
        </text>
        <text x="300" y="745" textAnchor="middle" className="text-sm" fill="hsl(var(--muted-foreground))">
          Vercel Platform (Serverless)
        </text>
        <text x="600" y="745" textAnchor="middle" className="text-sm" fill="hsl(var(--muted-foreground))">
          CDN & Edge Functions
        </text>
        <text x="900" y="745" textAnchor="middle" className="text-sm" fill="hsl(var(--muted-foreground))">
          Auto Scaling & CI/CD
        </text>

        {/* Arrow marker definition */}
        <defs>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="hsl(var(--muted-foreground))" />
          </marker>
        </defs>
      </svg>
    </div>
  )
}
