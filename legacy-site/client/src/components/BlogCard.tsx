import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock } from "lucide-react";
import { Link } from "wouter";

interface BlogCardProps {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  featuredImage: string;
}

export default function BlogCard({
  slug,
  title,
  excerpt,
  category,
  readTime,
  publishedAt,
  featuredImage,
}: BlogCardProps) {
  return (
    <Link href={`/blog/${slug}`}>
      <Card
        className="group h-full overflow-hidden hover-elevate active-elevate-2 transition-all"
        data-testid={`card-blog-${slug}`}
      >
        <div className="aspect-video overflow-hidden">
          <img
            src={featuredImage}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-testid={`img-blog-${slug}`}
          />
        </div>
        <CardHeader className="gap-2 space-y-0 pb-4">
          <Badge variant="secondary" className="w-fit" data-testid={`badge-category-${slug}`}>
            {category}
          </Badge>
          <h3 className="text-xl font-semibold leading-tight tracking-tight">
            {title}
          </h3>
        </CardHeader>
        <CardContent className="pb-6">
          <p className="mb-4 leading-relaxed text-muted-foreground">
            {excerpt}
          </p>
          <div className="flex items-center gap-4 text-xs text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-3 w-3" />
              <span>{new Date(publishedAt).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{readTime}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
