import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface ProjectProps {
  slug: string;
  title: string;
  description: string;
  image: string;
  repo: string;
}

export default function ProjectCard({ slug, title, description, image, repo }: ProjectProps) {
  return (
    <Card className="hover:shadow-lg transition">
      <CardHeader>
        <CardTitle>{title}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <img src={image} alt={title} className="rounded-lg" />
        <p className="text-gray-600">{description}</p>
        <div className="flex justify-between">
          <Link href={`/projects/${slug}`}>
            <Button>View</Button>
          </Link>
          <a href={repo} target="_blank" rel="noopener noreferrer">
            <Button variant="outline">Code</Button>
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
