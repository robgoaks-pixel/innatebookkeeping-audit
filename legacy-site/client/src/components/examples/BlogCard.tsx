import BlogCard from '../BlogCard'
import blogImage from '@assets/generated_images/Blog_Making_Tax_Digital_b181119d.png'

export default function BlogCardExample() {
  return (
    <div className="max-w-sm">
      <BlogCard
        id="1"
        slug="making-tax-digital-guide"
        title="Making Tax Digital: A Complete Guide for Small Businesses"
        excerpt="Everything you need to know about MTD compliance and how it affects your business in 2024."
        category="Making Tax Digital"
        readTime="5 min read"
        publishedAt="2024-10-15"
        featuredImage={blogImage}
      />
    </div>
  )
}
