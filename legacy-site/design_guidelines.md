# Design Guidelines: Innate Bookkeeping Website Redesign

## Design Approach

**Hybrid Approach**: Drawing from professional SaaS platforms like Stripe and Linear for their clean, trustworthy aesthetics, combined with financial services best practices. This approach balances modern sophistication with the credibility required for accounting services.

**Core Principles**:
- Establish immediate trust through clean, professional design
- Prioritize readability and clear information hierarchy
- Create breathing room that conveys expertise and confidence
- Modern without being trendy - timeless professional aesthetic

## Typography System

**Font Families** (Google Fonts):
- Primary: Inter (headers, UI elements) - weights 400, 500, 600, 700
- Secondary: Source Serif 4 (body text, blog content) - weights 400, 600

**Type Scale**:
- Hero Headline: text-5xl md:text-6xl lg:text-7xl, font-bold, tracking-tight
- Section Headers: text-3xl md:text-4xl lg:text-5xl, font-semibold
- Subsection Headers: text-2xl md:text-3xl, font-semibold
- Card Titles: text-xl md:text-2xl, font-semibold
- Body Text: text-base md:text-lg, leading-relaxed
- Small Text: text-sm, leading-normal
- Credentials/Badges: text-xs uppercase tracking-wider font-medium

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24, 32
- Micro spacing (within components): 2, 4
- Component padding: 6, 8, 12
- Section padding vertical: 16, 20, 24, 32
- Generous gaps between major sections: 24, 32

**Container Strategy**:
- Max-width: max-w-7xl for most sections
- Text content: max-w-3xl for optimal readability
- Blog posts: max-w-4xl for comfortable reading

**Grid Systems**:
- Services: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Blog listings: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- Testimonials: grid-cols-1 md:grid-cols-2
- FAQ: Single column with max-w-3xl

## Component Library

### Navigation
- Fixed header with subtle backdrop blur when scrolling
- Logo left, navigation center or right
- Clean, horizontal menu with even spacing (gap-8)
- Mobile: Hamburger menu with slide-in drawer
- CTA button in navigation for "Book Consultation"

### Hero Section
- Height: min-h-screen with content centered vertically
- Two-column layout on desktop: Left (60%) - headline, subheadline, dual CTAs; Right (40%) - professional image
- Credentials badge display: "AAT Licensed Practice" with subtle badge styling
- Trust indicators below CTAs: "19 Years Experience • Chester-Based • UK-Wide Service"
- Buttons with backdrop blur when overlaying images (backdrop-blur-sm bg-white/10)

### Service Cards
- Clean card design with subtle border or shadow
- Icon at top (64x64px from Heroicons)
- Service title with short description
- Expandable "Learn More" or list of included items
- Hover: Subtle lift transform (translate-y-1)

### Testimonial Cards
- Quote styling with large opening quotation mark
- Client name and business type
- Rounded avatar placeholder (could add real photos later)
- Card-based layout with even spacing

### Blog Components

**Blog Listing Page**:
- Filter/category pills at top (All, Making Tax Digital, Bookkeeping Tips, Accountancy Updates, Business Insights)
- Grid of article cards with featured image
- Article card: Image (aspect-video), category badge, title, excerpt (2-3 lines), read time, date
- "Load More" or pagination at bottom

**Individual Blog Post**:
- Hero area: Full-width featured image (aspect-[21/9])
- Article metadata: Author, date, read time, category
- Content area: Single column with generous line-height (leading-loose)
- Headings within article: clear hierarchy with spacing
- Pull quotes: Emphasized styling, larger text, border accent
- Related articles at bottom: 3-column grid of related posts
- Newsletter signup at end: "Stay updated on bookkeeping insights"

### FAQ Section
- Accordion-style expandable items
- Question always visible with toggle icon
- Smooth expand/collapse animation
- Even spacing between items (gap-4)

### Footer
- Multi-column layout: Company info, Quick Links, Services, Contact
- Social media icons (Facebook, Instagram, Email)
- Newsletter signup: Inline form with email input and subscribe button
- Legal links at very bottom
- Subtle top border separator

### Call-to-Action Sections
- Interspersed between major sections
- Centered layout with headline and single primary button
- Background treatment to distinguish from surrounding content
- Include value reinforcement: "Free Bookkeeping Health Check Included"

## Images

**Hero Section**: Professional bookkeeping imagery - organized desk with calculator, laptop showing financial software, or team photo of Rob and Caroline. Bright, clean aesthetic. Right side of two-column layout.

**Services Section**: Icon-based, no images needed for service cards

**About Section**: Team photo of Rob and Caroline in professional setting. Full-width or split with credentials/certifications display.

**Blog Listing**: Each article requires featured image (aspect-video ratio) - these would be relevant to article topics (charts, office scenes, tax documents, calculator close-ups)

**Blog Individual Posts**: Hero featured image for each post (aspect-[21/9]) - professional, topic-relevant imagery

**Testimonials**: Optional client photos (rounded avatars) - can use initials in circles as fallback

**Footer**: No images needed

## Accessibility & Interactions

**Focus States**: 
- Visible focus rings on all interactive elements (ring-2 ring-offset-2)
- Keyboard navigation fully supported

**Form Inputs**:
- Consistent height and padding across all inputs (h-12, px-4)
- Clear labels above inputs
- Placeholder text for guidance
- Validation states with helpful messaging

**Interactive Elements**:
- Buttons: Consistent padding (px-6 py-3 for primary, px-4 py-2 for secondary)
- Smooth transitions on all interactive states (transition-all duration-200)
- Subtle hover states: slight scale or opacity change
- No distracting animations - only purposeful micro-interactions

**Mobile Considerations**:
- Touch targets minimum 44x44px
- Adequate spacing between interactive elements
- Readable text sizes on mobile (never below 16px for body)
- Hamburger menu with clear open/close affordance

## Page-Specific Layouts

**Homepage Flow**:
1. Hero with value proposition
2. Trust indicators bar (clients served, years experience, certifications)
3. Services showcase (3-column grid)
4. About section with team photo and credentials
5. Testimonials (2-column)
6. FAQ accordion
7. Final CTA section with Calendly integration
8. Footer

**Blog Listing Flow**:
1. Page header with title and subtitle
2. Category filters
3. Article grid (3-column)
4. Pagination/load more
5. Newsletter signup CTA
6. Footer

**Individual Blog Post Flow**:
1. Hero featured image
2. Article header (title, metadata)
3. Table of contents (for longer posts)
4. Article content with proper hierarchy
5. Author bio card
6. Related articles
7. Comments/engagement section (optional)
8. Newsletter signup
9. Footer

This design creates a modern, trustworthy presence that positions Innate Bookkeeping as expert professionals while maintaining approachability through clean design and clear communication.