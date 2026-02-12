# How to Manage Your Blog with Notion

Your website is now connected to Notion, which means you can add and edit blog posts without any coding! This guide will show you exactly how to do it.

## Quick Overview

✅ **What you can do:**
- Add new blog posts in Notion - they appear on your website automatically
- Edit existing posts anytime
- Organize posts by categories
- Control which posts are published or hidden
- Add featured images to make posts visually appealing

✅ **What you DON'T need:**
- Any coding knowledge
- Access to the code
- Help from a developer

## Step 1: Set Up Your Notion Database

### 1.1 Create a New Database in Notion

1. Open Notion (notion.so)
2. Create a new page called "Blog Posts" (or any name you like)
3. In that page, create a **Table database** (not inline - full page)
4. You'll need the database ID for the next step

### 1.2 Get Your Database ID

1. Open your "Blog Posts" database in Notion
2. Look at the URL in your browser - it will look like:
   ```
   https://www.notion.so/yourworkspace/1234567890abcdef1234567890abcdef?v=...
   ```
3. Copy the long string of letters and numbers (the part after `/` and before `?v=`)
   - In the example above, it's: `1234567890abcdef1234567890abcdef`
4. This is your **Database ID** - save it for Step 2

### 1.3 Set Up Database Properties

Your Notion database needs these exact column names (case-sensitive):

| Property Name | Type | Required | Description |
|--------------|------|----------|-------------|
| **Title** | Title | ✅ Yes | The blog post title |
| **Slug** | Text | ✅ Yes | URL-friendly version (e.g., "my-first-post") |
| **Excerpt** | Text | ✅ Yes | Short description (1-2 sentences) |
| **Category** | Select | ✅ Yes | Category like "Bookkeeping Tips" |
| **Read Time** | Text | ✅ Yes | e.g., "5 min read" |
| **Published Date** | Date | ✅ Yes | When the post should appear published |
| **Published** | Checkbox | ✅ Yes | Check to show on website, uncheck to hide |
| **Featured Image** | URL | ⚪ Optional | Link to an image (more on this below) |
| **Author** | Text | ⚪ Optional | Author name (defaults to "Innate Bookkeeping") |

**Important Tips:**
- The property names must match exactly (including capital letters)
- The "Published" checkbox controls whether a post shows on your website
- The "Slug" should be lowercase with hyphens (e.g., "making-tax-digital-guide")

## Step 2: Share Your Database with the Integration

**CRITICAL STEP:** Your Notion database must be shared with the Replit integration for the blog to work.

1. Open your "Blog Posts" database in Notion
2. Click the **"..."** button (three dots) in the top-right corner of the page
3. Click **"Add connections"** or **"Connect to"**
4. Search for and select **"Replit"** from the list of integrations
5. Click **"Confirm"** to grant access

**Important:** If you skip this step, your blog won't be able to read posts from Notion!

## Step 3: Configure the Database ID

You need to add your Database ID to your Replit project:

1. In Replit, look for the **Secrets** tab (🔒 lock icon in the left sidebar)
2. Click "+ New secret"
3. For the **Key**, enter: `NOTION_DATABASE_ID`
4. For the **Value**, paste your Database ID from Step 1.2
5. Click "Add new secret"

That's it! Your website is now connected to your Notion database.

## Step 4: Add Your First Blog Post

Let's create a sample blog post to test everything:

1. In your Notion "Blog Posts" database, click "+ New"
2. Fill in the fields:
   - **Title**: Making Tax Digital: A Complete Guide for Small Businesses
   - **Slug**: making-tax-digital-guide
   - **Excerpt**: Everything you need to know about MTD compliance and how it affects your business in 2024.
   - **Category**: Making Tax Digital
   - **Read Time**: 5 min read
   - **Published Date**: Today's date
   - **Published**: ✅ Check this box
   - **Featured Image**: (optional for now)
   - **Author**: Your name (optional)

3. In the page content area below the properties, write your blog post:
   - Use headings (Heading 1, Heading 2, Heading 3)
   - Write paragraphs
   - Add bullet points or numbered lists

4. That's it! Your post should now appear on your website's blog page.

## Adding Featured Images

You have two options for featured images:

### Option 1: Use an Image URL
1. Upload your image to a service like Imgur, Google Drive (public link), or any image hosting
2. Copy the direct image URL
3. Paste it into the **Featured Image** field in Notion

### Option 2: Leave it Blank
- The blog will work fine without featured images
- Posts without images will just show the title and excerpt

## Managing Your Blog Posts

### To Edit a Post
1. Open the post in your Notion database
2. Make your changes
3. Save (Notion auto-saves)
4. The website updates automatically!

### To Unpublish a Post
1. Open the post in Notion
2. Uncheck the "Published" checkbox
3. The post disappears from your website immediately

### To Republish a Post
1. Check the "Published" checkbox again
2. The post reappears on your website

### To Delete a Post
1. Delete it from your Notion database
2. It's removed from your website

## Categories

You can create any categories you want! Some suggestions:
- Making Tax Digital
- Bookkeeping Tips
- Accountancy Updates
- Tax Planning
- Xero Software
- Business Finance

The website automatically shows filter badges for all categories you use.

## Tips for Great Blog Posts

### Writing Slugs
- Use lowercase letters only
- Replace spaces with hyphens (-)
- Keep it short and descriptive
- Example: "5-tips-for-cash-flow" instead of "5 Tips For Cash Flow"

### Featured Images
- Use professional, relevant images
- Recommended size: 1200x630 pixels (or similar aspect ratio)
- Make sure you have permission to use the image

### Content Writing in Notion
- Use **Heading 2** for main sections
- Use **Heading 3** for subsections
- Keep paragraphs short (2-4 sentences)
- Use bullet points for lists
- Bold important points

## Troubleshooting

### "My post isn't showing on the website"
- ✅ Is the "Published" checkbox checked?
- ✅ Is the "Title" filled in?
- ✅ Is the "Slug" filled in?
- ✅ Did you add the NOTION_DATABASE_ID secret in Replit?
- ✅ Try refreshing the website (Ctrl+F5 or Cmd+Shift+R)

### "I see 'No blog posts yet' message"
- Check that your NOTION_DATABASE_ID is set correctly in Replit Secrets
- Make sure at least one post has the "Published" checkbox checked
- Verify all required fields are filled in

### "My image isn't showing"
- Check that the image URL is public and accessible
- Try opening the URL in a new browser tab - if it doesn't load, the website can't use it
- Make sure the URL ends with an image extension (.jpg, .png, .webp)

## Need Help?

If you're stuck:
1. Double-check that all property names in Notion match exactly (including capitals)
2. Make sure the "Published" checkbox is checked
3. Verify your NOTION_DATABASE_ID is set in Replit Secrets
4. Try creating a simple test post with just the required fields

---

**That's it!** You now have complete control over your blog content. No coding required - just edit in Notion and your website updates automatically. 🎉
