import { Client } from '@notionhq/client';

let connectionSettings: any;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=notion',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('Notion not connected');
  }
  return accessToken;
}

export async function getUncachableNotionClient() {
  const accessToken = await getAccessToken();
  return new Client({ auth: accessToken });
}

export interface NotionBlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  readTime: string;
  publishedAt: string;
  featuredImage: string;
  author: string;
}

export async function getBlogPostsFromNotion(): Promise<NotionBlogPost[]> {
  try {
    const accessToken = await getAccessToken();
    
    const databaseId = process.env.NOTION_DATABASE_ID;
    if (!databaseId) {
      console.warn('NOTION_DATABASE_ID not set, returning empty array');
      return [];
    }

    const response = await fetch(`https://api.notion.com/v1/databases/${databaseId}/query`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${accessToken}`,
        'Notion-Version': '2022-06-28',
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        filter: {
          property: 'Published',
          checkbox: {
            equals: true
          }
        },
        sorts: [
          {
            property: 'Published Date',
            direction: 'descending'
          }
        ]
      })
    });

    if (!response.ok) {
      console.error('Notion API error:', response.status, await response.text());
      return [];
    }

    const data = await response.json() as any;

    const posts: NotionBlogPost[] = [];

    for (const page of data.results) {
      if (!('properties' in page)) continue;

      const properties = page.properties;

      const title = properties.Title?.type === 'title' 
        ? properties.Title.title[0]?.plain_text || ''
        : '';

      const slug = properties.Slug?.type === 'rich_text'
        ? properties.Slug.rich_text[0]?.plain_text || ''
        : '';

      const excerpt = properties.Excerpt?.type === 'rich_text'
        ? properties.Excerpt.rich_text[0]?.plain_text || ''
        : '';

      const category = properties.Category?.type === 'select'
        ? properties.Category.select?.name || 'Uncategorized'
        : 'Uncategorized';

      const readTime = properties['Read Time']?.type === 'rich_text'
        ? properties['Read Time'].rich_text[0]?.plain_text || '5 min read'
        : '5 min read';

      const publishedAt = properties['Published Date']?.type === 'date'
        ? properties['Published Date'].date?.start || new Date().toISOString()
        : new Date().toISOString();

      const featuredImage = properties['Featured Image']?.type === 'url'
        ? properties['Featured Image'].url || ''
        : '';

      const author = properties.Author?.type === 'rich_text'
        ? properties.Author.rich_text[0]?.plain_text || 'Innate Bookkeeping'
        : 'Innate Bookkeeping';

      const blocksResponse = await fetch(`https://api.notion.com/v1/blocks/${page.id}/children`, {
        headers: {
          'Authorization': `Bearer ${accessToken}`,
          'Notion-Version': '2022-06-28'
        }
      });

      let content = '';
      if (blocksResponse.ok) {
        const blocksData = await blocksResponse.json() as any;
        
        let inBulletList = false;
        let inNumberedList = false;

        for (const block of blocksData.results) {
          if (!('type' in block)) continue;

          if (block.type === 'paragraph' && 'paragraph' in block) {
            if (inBulletList) {
              content += `</ul>\n`;
              inBulletList = false;
            }
            if (inNumberedList) {
              content += `</ol>\n`;
              inNumberedList = false;
            }
            const text = block.paragraph.rich_text
              .map((t: any) => t.plain_text)
              .join('');
            content += `<p>${text}</p>\n`;
          } else if (block.type === 'heading_1' && 'heading_1' in block) {
            if (inBulletList) {
              content += `</ul>\n`;
              inBulletList = false;
            }
            if (inNumberedList) {
              content += `</ol>\n`;
              inNumberedList = false;
            }
            const text = block.heading_1.rich_text
              .map((t: any) => t.plain_text)
              .join('');
            content += `<h1>${text}</h1>\n`;
          } else if (block.type === 'heading_2' && 'heading_2' in block) {
            if (inBulletList) {
              content += `</ul>\n`;
              inBulletList = false;
            }
            if (inNumberedList) {
              content += `</ol>\n`;
              inNumberedList = false;
            }
            const text = block.heading_2.rich_text
              .map((t: any) => t.plain_text)
              .join('');
            content += `<h2>${text}</h2>\n`;
          } else if (block.type === 'heading_3' && 'heading_3' in block) {
            if (inBulletList) {
              content += `</ul>\n`;
              inBulletList = false;
            }
            if (inNumberedList) {
              content += `</ol>\n`;
              inNumberedList = false;
            }
            const text = block.heading_3.rich_text
              .map((t: any) => t.plain_text)
              .join('');
            content += `<h3>${text}</h3>\n`;
          } else if (block.type === 'bulleted_list_item' && 'bulleted_list_item' in block) {
            if (inNumberedList) {
              content += `</ol>\n`;
              inNumberedList = false;
            }
            if (!inBulletList) {
              content += `<ul>\n`;
              inBulletList = true;
            }
            const text = block.bulleted_list_item.rich_text
              .map((t: any) => t.plain_text)
              .join('');
            content += `<li>${text}</li>\n`;
          } else if (block.type === 'numbered_list_item' && 'numbered_list_item' in block) {
            if (inBulletList) {
              content += `</ul>\n`;
              inBulletList = false;
            }
            if (!inNumberedList) {
              content += `<ol>\n`;
              inNumberedList = true;
            }
            const text = block.numbered_list_item.rich_text
              .map((t: any) => t.plain_text)
              .join('');
            content += `<li>${text}</li>\n`;
          }
        }

        if (inBulletList) {
          content += `</ul>\n`;
        }
        if (inNumberedList) {
          content += `</ol>\n`;
        }
      }

      if (title && slug) {
        posts.push({
          id: page.id,
          title,
          slug,
          excerpt,
          content,
          category,
          readTime,
          publishedAt,
          featuredImage,
          author
        });
      }
    }

    return posts;
  } catch (error) {
    console.error('Error fetching blog posts from Notion:', error);
    return [];
  }
}

export async function getBlogPostBySlug(slug: string): Promise<NotionBlogPost | null> {
  const posts = await getBlogPostsFromNotion();
  return posts.find(post => post.slug === slug) || null;
}
