import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Music, Clock, Calendar, ArrowRight } from "lucide-react"
import Link from "next/link"
import Header from "@/components/header"

export default function ProjectsPage() {
  // Sample projects data
  const projects = [
    {
      id: "1",
      title: "Summer Vibes",
      description: "Lo-fi hip hop track with Rhodes and vinyl samples",
      lastEdited: "2 days ago",
      duration: "3:45",
      genres: ["Lo-Fi", "Hip-Hop"],
      status: "In Progress",
    },
    {
      id: "2",
      title: "Midnight Drive",
      description: "Synthwave track with retro drums and arpeggios",
      lastEdited: "1 week ago",
      duration: "4:12",
      genres: ["Synthwave", "Electronic"],
      status: "Complete",
    },
    {
      id: "3",
      title: "Urban Jungle",
      description: "Drum and bass experiment with field recordings",
      lastEdited: "3 days ago",
      duration: "5:30",
      genres: ["Drum & Bass", "Experimental"],
      status: "Draft",
    },
  ]

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-1 container py-8 px-4 md:px-6">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold">Your Projects</h1>
          <Button>New Project</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <Card key={project.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="flex items-center gap-2">
                    <Music className="h-5 w-5" />
                    {project.title}
                  </CardTitle>
                  <Badge
                    variant={
                      project.status === "Complete"
                        ? "default"
                        : project.status === "In Progress"
                          ? "secondary"
                          : "outline"
                    }
                  >
                    {project.status}
                  </Badge>
                </div>
                <CardDescription>{project.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.genres.map((genre, index) => (
                    <Badge key={index} variant="outline">
                      {genre}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {project.duration}
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {project.lastEdited}
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/projects/${project.id}`} className="w-full">
                  <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                    View Project
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </main>
    </div>
  )
}
