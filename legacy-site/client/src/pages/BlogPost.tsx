import { useRoute } from "wouter";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ContactDialog from "@/components/ContactDialog";
import { Calendar, Clock, ArrowLeft } from "lucide-react";
import { Link } from "wouter";

import mtdImage from "@assets/generated_images/Modern_planning_lifestyle_image_8dfa9a09.png";
import bookkeepingImage from "@assets/generated_images/Small_business_storefront_lifestyle_489f7253.png";
import cashFlowImage from "@assets/generated_images/Team_meeting_collaboration_warm_9a3efc3a.png";

// todo: remove mock functionality
const mockBlogPosts: Record<string, any> = {
  "making-tax-digital-guide": {
    id: "1",
    slug: "making-tax-digital-guide",
    title: "Making Tax Digital: A Complete Guide for Small Businesses",
    excerpt:
      "Everything you need to know about MTD compliance and how it affects your business in 2024.",
    content: `
      <p>Making Tax Digital (MTD) is a UK government initiative designed to make it easier for individuals and businesses to keep on top of their taxes.</p>

      <h2>What is Making Tax Digital?</h2>
      <p>MTD requires businesses to keep digital records and submit VAT returns using compatible software. This initiative aims to transform the UK tax system, making it more effective, efficient, and easier for taxpayers to get their tax right.</p>

      <h2>Who Does It Affect?</h2>
      <p>Currently, MTD for VAT affects VAT-registered businesses with a taxable turnover above the VAT threshold. From April 2026, MTD for Income Tax will affect sole traders and landlords with business or property income above £50,000.</p>

      <h2>Key Requirements</h2>
      <ul>
        <li>Keep digital records of all transactions</li>
        <li>Use MTD-compatible software (like Xero)</li>
        <li>Submit VAT returns digitally through the software</li>
        <li>Maintain digital links between software systems</li>
      </ul>

      <h2>How We Can Help</h2>
      <p>At Innate Bookkeeping, we specialize in MTD compliance. As Xero-certified advisors, we ensure your bookkeeping processes align perfectly with MTD requirements. We handle the setup, manage your records digitally, and submit your VAT returns on time.</p>

      <p>Getting started with MTD doesn't have to be stressful. With the right support and software, it can actually make managing your business finances easier and more efficient.</p>
    `,
    category: "Making Tax Digital",
    readTime: "5 min read",
    publishedAt: "2024-10-15",
    featuredImage: mtdImage,
    author: "Rob & Caroline",
  },
  "bookkeeping-tips-cash-flow": {
    id: "2",
    slug: "bookkeeping-tips-cash-flow",
    title: "5 Essential Bookkeeping Tips for Better Cash Flow Management",
    excerpt:
      "Discover practical strategies to improve your cash flow through effective bookkeeping practices.",
    content: `
      <p>Cash flow is the lifeblood of any business. Poor cash flow management is one of the leading causes of business failure, yet it's completely preventable with good bookkeeping practices.</p>

      <h2>1. Keep Your Books Up-to-Date</h2>
      <p>Don't wait until month-end or quarter-end to update your books. Regular updates give you a real-time view of your cash position and help you make informed decisions.</p>

      <h2>2. Invoice Promptly and Follow Up</h2>
      <p>Send invoices as soon as work is completed. Set up a system for following up on overdue payments. The faster you invoice, the faster you get paid.</p>

      <h2>3. Track Your Expenses Carefully</h2>
      <p>Know where every penny goes. Categorize expenses properly so you can identify areas where you might be overspending and opportunities to reduce costs.</p>

      <h2>4. Forecast Your Cash Flow</h2>
      <p>Use your historical data to predict future cash flow. This helps you prepare for lean periods and identify when you might need additional funding.</p>

      <h2>5. Reconcile Regularly</h2>
      <p>Regular bank reconciliation ensures your records match reality. This helps catch errors early and gives you confidence in your financial reports.</p>

      <p>Need help implementing these practices? We can take care of all your bookkeeping needs, giving you accurate, up-to-date financial information whenever you need it.</p>
    `,
    category: "Bookkeeping Tips",
    readTime: "6 min read",
    publishedAt: "2024-10-10",
    featuredImage: cashFlowImage,
    author: "Rob & Caroline",
  },
  "xero-vs-traditional-bookkeeping": {
    id: "3",
    slug: "xero-vs-traditional-bookkeeping",
    title: "Why Xero is Revolutionizing Small Business Bookkeeping",
    excerpt:
      "Explore how cloud-based accounting software like Xero is transforming the way small businesses manage their finances.",
    content: `
      <p>The world of bookkeeping has changed dramatically in recent years. Cloud-based accounting software like Xero is making professional financial management accessible to businesses of all sizes.</p>

      <h2>Real-Time Financial Visibility</h2>
      <p>Unlike traditional bookkeeping methods, Xero gives you instant access to your financial data from anywhere, at any time. This means you can make informed business decisions based on up-to-date information.</p>

      <h2>Automatic Bank Feeds</h2>
      <p>Xero automatically imports your bank transactions, saving hours of manual data entry. The software learns from your categorizations, making the process faster over time.</p>

      <h2>Easy Collaboration</h2>
      <p>Cloud-based systems make it easy for you to work with your bookkeeper or accountant. Everyone can access the same information in real-time, eliminating version control issues.</p>

      <h2>MTD Compliance Built-In</h2>
      <p>Xero is fully compliant with Making Tax Digital requirements, making VAT returns straightforward and ensuring you meet HMRC's digital record-keeping standards.</p>

      <h2>Getting Started with Xero</h2>
      <p>While Xero is powerful, it does have a learning curve. That's where we come in. We provide comprehensive Xero training and setup services, ensuring you and your team can use the software efficiently from day one.</p>

      <p>Ready to modernize your bookkeeping? We can help you transition to Xero and provide ongoing support to ensure you're getting the most from the software.</p>
    `,
    category: "Accountancy Updates",
    readTime: "4 min read",
    publishedAt: "2024-10-05",
    featuredImage: bookkeepingImage,
    author: "Rob & Caroline",
  },
};

export default function BlogPost() {
  const [, params] = useRoute("/blog/:slug");
  const post = params?.slug ? mockBlogPosts[params.slug] : null;

  if (!post) {
    return (
      <div className="min-h-screen">
        <Navigation />
        <div className="mx-auto max-w-4xl px-4 py-20 text-center">
          <h1 className="mb-4 text-4xl font-bold">Post not found</h1>
          <Link href="/blog">
            <Button data-testid="button-back-to-blog">Back to Blog</Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navigation />

      <article className="py-12">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <Link href="/blog">
            <Button
              variant="ghost"
              className="mb-8 gap-2"
              data-testid="button-back"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Blog
            </Button>
          </Link>

          <div className="mb-8">
            <Badge variant="secondary" className="mb-4" data-testid="badge-category">
              {post.category}
            </Badge>
            <h1 className="mb-6 text-4xl font-bold tracking-tight lg:text-5xl">
              {post.title}
            </h1>
            <div className="flex items-center gap-4 text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <Calendar className="h-4 w-4" />
                <span>{new Date(post.publishedAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4" />
                <span>{post.readTime}</span>
              </div>
              <span>By {post.author}</span>
            </div>
          </div>

          <div className="mb-12 overflow-hidden rounded-lg">
            <img
              src={post.featuredImage}
              alt={post.title}
              className="aspect-[21/9] w-full object-cover"
              data-testid="img-featured"
            />
          </div>

          <div
            className="prose prose-lg max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-p:leading-loose prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
            dangerouslySetInnerHTML={{ __html: post.content }}
            data-testid="content-article"
          />

          <div className="mt-16 rounded-lg bg-muted/50 p-8">
            <h3 className="mb-4 text-2xl font-semibold">Need Expert Help?</h3>
            <p className="mb-6 leading-relaxed text-muted-foreground">
              Our team at Innate Bookkeeping is here to help you navigate all
              aspects of bookkeeping and compliance. Book a free consultation to
              discuss your specific needs.
            </p>
            <ContactDialog />
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}