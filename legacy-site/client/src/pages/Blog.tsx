import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import BlogCard from "@/components/BlogCard";
import { Card, CardContent } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertCircle, CheckCircle, XCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  readTime: string;
  publishedAt: string;
  featuredImage: string;
  author: string;
}

export default function Blog() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [testResult, setTestResult] = useState<any>(null);

  const testConnection = async () => {
    try {
      const response = await fetch("/api/test-notion");
      const data = await response.json();
      setTestResult(data);
    } catch (error) {
      setTestResult({ status: "error", message: "Failed to connect to server" });
    }
  };

  const { data: blogPosts = [], isLoading, error } = useQuery<BlogPost[]>({
    queryKey: ['/api/blog-posts'],
  });

  const categories = useMemo(() => {
    const uniqueCategories = new Set<string>();
    blogPosts.forEach(post => uniqueCategories.add(post.category));
    return ["All", ...Array.from(uniqueCategories).sort()];
  }, [blogPosts]);

  const filteredPosts =
    selectedCategory === "All"
      ? blogPosts
      : blogPosts.filter((post) => post.category === selectedCategory);

  if (isLoading) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h1 className="mb-4 text-5xl font-bold tracking-tight lg:text-6xl">
                Blog & Insights
              </h1>
              <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
                Loading articles...
              </p>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <section className="py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-12 text-center">
              <h1 className="mb-4 text-5xl font-bold tracking-tight lg:text-6xl">
                Blog & Insights
              </h1>
              <div className="mx-auto max-w-2xl rounded-lg border border-destructive/20 bg-destructive/10 p-6">
                <p className="text-lg font-medium text-destructive">
                  Unable to load blog posts
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  There was an error connecting to the blog. Please try again later or contact support if the problem persists.
                </p>
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 text-center">
            <h1 className="mb-4 text-5xl font-bold tracking-tight lg:text-6xl">
              Blog & Insights
            </h1>
            <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
              Expert advice on bookkeeping, tax compliance, and financial
              management for UK businesses
            </p>

            {/* Notion Connection Test */}
            <div className="mt-8 max-w-2xl mx-auto">
              <Button onClick={testConnection} variant="outline" className="mb-4">
                Test Notion Connection
              </Button>

              {testResult && (
                <Alert className={testResult.status === "success" ? "border-green-500" : "border-red-500"}>
                  {testResult.status === "success" ? (
                    <CheckCircle className="h-4 w-4 text-green-500" />
                  ) : (
                    <XCircle className="h-4 w-4 text-red-500" />
                  )}
                  <AlertDescription className="text-left">
                    <div className="font-semibold mb-2">{testResult.message}</div>
                    {testResult.details && <div className="text-sm mb-2">{testResult.details}</div>}
                    {testResult.fix && (
                      <div className="text-sm bg-muted p-2 rounded mt-2">
                        <strong>Fix:</strong> {testResult.fix}
                      </div>
                    )}
                    {testResult.databaseId && (
                      <div className="text-sm text-muted-foreground mt-2">
                        Database ID: {testResult.databaseId}
                      </div>
                    )}
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </div>

          {blogPosts.length > 0 && (
            <div className="mb-12 flex flex-wrap justify-center gap-2">
              {categories.map((category) => (
                <Badge
                  key={category}
                  variant={selectedCategory === category ? "default" : "secondary"}
                  className="cursor-pointer hover-elevate active-elevate-2"
                  onClick={() => setSelectedCategory(category)}
                  data-testid={`badge-filter-${category.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  {category}
                </Badge>
              ))}
            </div>
          )}

          {filteredPosts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-lg text-muted-foreground">
                No blog posts yet. Check back soon for expert insights!
              </p>
            </div>
          ) : (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <BlogCard key={post.id} {...post} />
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}