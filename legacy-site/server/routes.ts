import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { getBlogPostsFromNotion, getBlogPostBySlug } from "./notion";
import { sendContactEmail } from "./email";
import { contactFormSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Test endpoint to verify Notion connection
  app.get("/api/test-notion", async (_req, res) => {
    try {
      const databaseId = process.env.NOTION_DATABASE_ID;
      if (!databaseId) {
        return res.json({ 
          status: "error", 
          message: "NOTION_DATABASE_ID not set in Secrets",
          fix: "Add NOTION_DATABASE_ID to Replit Secrets with value: 29cde6b39ea880e58891c7843392b4f1"
        });
      }
      
      const posts = await getBlogPostsFromNotion();
      res.json({ 
        status: "success", 
        message: "Notion connection working!", 
        databaseId: databaseId.substring(0, 8) + "...", 
        postsFound: posts.length,
        details: posts.length === 0 
          ? "Database connected but no published posts found. Make sure you have posts with 'Published' checkbox checked."
          : `Found ${posts.length} published post(s)`
      });
    } catch (error: any) {
      res.json({ 
        status: "error", 
        message: error.message || "Connection failed",
        details: error.stack,
        fix: error.message.includes('Notion not connected') 
          ? "Share your Notion database with the Replit integration (see NOTION_SETUP.md Step 2)"
          : "Check that your database ID is correct and the integration has access"
      });
    }
  });

  app.get("/api/blog-posts", async (_req, res) => {
    try {
      const posts = await getBlogPostsFromNotion();
      res.json(posts);
    } catch (error) {
      console.error("Error fetching blog posts:", error);
      res.status(500).json({ message: "Failed to fetch blog posts" });
    }
  });

  app.get("/api/blog-posts/:slug", async (req, res) => {
    try {
      const post = await getBlogPostBySlug(req.params.slug);
      if (!post) {
        res.status(404).json({ message: "Blog post not found" });
        return;
      }
      res.json(post);
    } catch (error) {
      console.error("Error fetching blog post:", error);
      res.status(500).json({ message: "Failed to fetch blog post" });
    }
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      
      await sendContactEmail(validatedData);
      
      res.json({ 
        success: true, 
        message: "Your message has been sent successfully! We'll get back to you soon." 
      });
    } catch (error: any) {
      console.error("Error sending contact email:", error);
      
      if (error.name === 'ZodError') {
        res.status(400).json({ 
          success: false, 
          message: "Please check your form and try again.",
          errors: error.errors 
        });
        return;
      }
      
      res.status(500).json({ 
        success: false, 
        message: "Failed to send your message. Please try again or contact us directly at contact@innatebookkeeping.com" 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
