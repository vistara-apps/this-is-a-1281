import OpenAI from 'openai'

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'demo-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

// Demo data for when API is not available
const demoIdeas = [
  {
    title: "10 Social Media Trends That Will Dominate 2024",
    description: "Explore the latest social media trends including AI-powered content creation, short-form video evolution, and authentic storytelling techniques that brands are using to connect with audiences.",
    suggestedPlatforms: ["LinkedIn", "Twitter", "Instagram"],
    estimatedTime: "5 min read",
    contentType: "blog-post"
  },
  {
    title: "The Ultimate Guide to Email Marketing Automation",
    description: "Learn how to set up effective email marketing campaigns that convert. Cover segmentation, personalization, and automation workflows that save time while increasing engagement.",
    suggestedPlatforms: ["Email", "LinkedIn", "Medium"],
    estimatedTime: "8 min read",
    contentType: "blog-post"
  },
  {
    title: "5 Common SEO Mistakes That Are Killing Your Rankings",
    description: "Identify and fix the most common SEO mistakes that prevent websites from ranking higher. Include technical SEO issues, content problems, and link building errors.",
    suggestedPlatforms: ["YouTube", "Blog", "LinkedIn"],
    estimatedTime: "6 min read",
    contentType: "video-script"
  }
]

const demoContent = {
  title: "The Complete Guide to Content Marketing Strategy",
  content: `# The Complete Guide to Content Marketing Strategy

Content marketing has become the cornerstone of successful digital marketing efforts. In this comprehensive guide, we'll explore the essential elements of creating a content strategy that drives results.

## Why Content Marketing Matters

Content marketing is more than just creating blog posts or social media updates. It's about building meaningful relationships with your audience by providing value, solving problems, and establishing trust.

### Key Benefits:
- Increased brand awareness
- Higher search engine rankings
- Better customer engagement
- Cost-effective lead generation
- Long-term relationship building

## Building Your Content Strategy

### 1. Define Your Goals
Start by clearly defining what you want to achieve with your content marketing efforts. Common goals include:
- Brand awareness
- Lead generation
- Customer education
- Sales conversion
- Community building

### 2. Know Your Audience
Understanding your target audience is crucial for creating content that resonates. Consider:
- Demographics and psychographics
- Pain points and challenges
- Content consumption preferences
- Preferred platforms and channels

### 3. Content Planning and Creation
Develop a content calendar that aligns with your business objectives and audience needs. Focus on:
- Educational content that solves problems
- Entertaining content that engages
- Inspirational content that motivates
- Promotional content that converts

## Measuring Success

Track key metrics to ensure your content marketing efforts are paying off:
- Website traffic and engagement
- Social media metrics
- Email open and click rates
- Lead generation and conversion rates
- Brand mention and sentiment

Remember, content marketing is a marathon, not a sprint. Consistency and quality are key to long-term success.`,
  wordCount: 287,
  readingTime: "3 min read"
}

const demoPlatformPredictions = [
  {
    platform: "LinkedIn",
    score: 87,
    engagement: 82,
    audienceMatch: 91,
    reasoning: "Professional tone and business-focused content align perfectly with LinkedIn's audience. The educational nature of the content is highly valued on this platform.",
    suggestions: [
      "Add industry statistics and data points",
      "Include actionable takeaways",
      "Use professional headshots and infographics"
    ]
  },
  {
    platform: "Twitter",
    score: 73,
    engagement: 78,
    audienceMatch: 68,
    reasoning: "Content can be broken into tweet threads and engaging snippets. The topic has good viral potential but needs to be condensed for Twitter's format.",
    suggestions: [
      "Create a Twitter thread with key points",
      "Add relevant hashtags (#ContentMarketing #DigitalMarketing)",
      "Include engaging visuals or GIFs"
    ]
  },
  {
    platform: "Medium",
    score: 91,
    engagement: 89,
    audienceMatch: 93,
    reasoning: "Medium's audience loves in-depth, educational content. The long-form format is perfect for comprehensive guides and thought leadership pieces.",
    suggestions: [
      "Add more detailed examples and case studies",
      "Include relevant tags for discoverability",
      "Engage with comments to build community"
    ]
  },
  {
    platform: "Instagram",
    score: 45,
    engagement: 52,
    audienceMatch: 38,
    reasoning: "The content is text-heavy and educational, which doesn't align well with Instagram's visual-first approach. Would need significant adaptation.",
    suggestions: [
      "Create infographic carousels with key points",
      "Use visual storytelling techniques",
      "Focus on behind-the-scenes content creation process"
    ]
  }
]

export const generateContentIdeas = async (formData) => {
  try {
    // Check if we have a valid API key
    if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
      // Return demo data if no API key
      return demoIdeas.slice(0, 3)
    }

    const prompt = `Generate 3 unique content ideas for:
    - Niche: ${formData.niche}
    - Target Audience: ${formData.targetAudience || 'General audience'}
    - Content Format: ${formData.contentFormat || 'Any format'}
    - Keywords: ${formData.keywords || 'None specified'}
    
    For each idea, provide:
    1. A compelling title
    2. A detailed description (2-3 sentences)
    3. Suggested platforms for distribution
    4. Estimated reading/viewing time
    
    Format as JSON array with objects containing: title, description, suggestedPlatforms, estimatedTime, contentType`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a content marketing expert that generates creative and engaging content ideas. Always respond with valid JSON.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1000
    })

    const content = response.choices[0].message.content
    const ideas = JSON.parse(content)
    
    return Array.isArray(ideas) ? ideas : [ideas]
  } catch (error) {
    console.error('Error generating content ideas:', error)
    // Fallback to demo data
    return demoIdeas.slice(0, 3)
  }
}

export const assembleContent = async ({ idea, additionalContext, tone, length, keyPoints, previousContent, refinementRequest }) => {
  try {
    // Check if we have a valid API key
    if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
      // Return demo data if no API key
      return demoContent
    }

    const isRefinement = previousContent && refinementRequest

    let prompt
    if (isRefinement) {
      prompt = `Refine and improve the following content based on the refinement request:

Original Content: ${previousContent}

Refinement Request: ${refinementRequest}

Additional Context: ${additionalContext || 'None'}
Tone: ${tone || 'Professional'}
Key Points to Include: ${keyPoints || 'None specified'}

Please improve the content while maintaining its core message and structure.`
    } else {
      prompt = `Create content based on this idea:
      
Title: ${idea.title}
Description: ${idea.description}

Additional Requirements:
- Additional Context: ${additionalContext || 'None'}
- Tone: ${tone || 'Professional'}
- Length: ${length || 'Medium'}
- Key Points: ${keyPoints || 'None specified'}

Create a well-structured piece of content with a compelling title and engaging body text. Include headers, bullet points, and actionable insights where appropriate.`
    }

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are an expert content writer that creates engaging, well-structured content. Always provide complete, publication-ready content.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 2000
    })

    const content = response.choices[0].message.content
    const wordCount = content.split(' ').length
    const readingTime = Math.ceil(wordCount / 200) + ' min read'

    return {
      title: idea.title,
      content: content,
      wordCount: wordCount,
      readingTime: readingTime
    }
  } catch (error) {
    console.error('Error assembling content:', error)
    // Fallback to demo data
    return demoContent
  }
}

export const predictPlatformPerformance = async (generatedContent) => {
  try {
    // Check if we have a valid API key
    if (!import.meta.env.VITE_OPENAI_API_KEY || import.meta.env.VITE_OPENAI_API_KEY === 'demo-key') {
      // Return demo data if no API key
      return demoPlatformPredictions
    }

    const prompt = `Analyze this content for platform performance prediction:

Title: ${generatedContent.title}
Content: ${generatedContent.content.substring(0, 500)}...
Word Count: ${generatedContent.wordCount}

Predict performance on major social platforms: LinkedIn, Twitter, Instagram, Facebook, TikTok, YouTube, Medium, Reddit.

For each platform, provide:
1. Overall score (0-100)
2. Engagement potential (0-100)
3. Audience match (0-100)
4. Reasoning for the scores
5. 2-3 optimization suggestions

Format as JSON array with objects containing: platform, score, engagement, audienceMatch, reasoning, suggestions (array)`

    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a social media analytics expert that predicts content performance across platforms. Always respond with valid JSON.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.5,
      max_tokens: 1500
    })

    const content = response.choices[0].message.content
    const predictions = JSON.parse(content)
    
    return Array.isArray(predictions) ? predictions : [predictions]
  } catch (error) {
    console.error('Error predicting platform performance:', error)
    // Fallback to demo data
    return demoPlatformPredictions
  }
}