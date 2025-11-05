# 🎨 Customization Guide

This guide will help you personalize every aspect of your portfolio to make it uniquely yours.

## 📝 Quick Start Customization

### 1. Personal Information

**File: `app/layout.tsx`**

Update your site metadata:
```typescript
export const metadata: Metadata = {
  title: 'John Doe | Portfolio',
  description: 'Full-stack developer specializing in modern web applications',
  keywords: ['web development', 'react', 'next.js', 'portfolio'],
  authors: [{ name: 'John Doe' }],
}
```

### 2. Hero Section

**File: `components/Hero.tsx`**

**Line 120-124** - Update your tagline:
```typescript
<p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
  Your Custom Tagline Here
</p>
```

**Line 127-131** - Update description:
```typescript
<p className="text-lg text-gray-400 mb-12 max-w-2xl mx-auto">
  Your personal description and value proposition
</p>
```

### 3. Projects

**File: `components/Projects.tsx`**

**Line 7-52** - Replace with your projects:
```typescript
const projects = [
  {
    id: 1,
    title: 'Project Name',
    category: 'Web Development', // Options: 'Data Science', 'Mobile App', 'Full Stack'
    description: 'Detailed project description (2-3 sentences)',
    image: 'https://your-image-url.com/project.jpg',
    tags: ['React', 'Node.js', 'PostgreSQL'], // Your tech stack
    metrics: {
      impact: '50% faster performance',
      users: '25K+ users',
      performance: 'A+ rating'
    },
    github: 'https://github.com/yourusername/project',
    demo: 'https://project-demo.com',
  },
  // Add 3-6 projects for best results
]
```

### 4. Skills

**File: `components/Skills.tsx`**

**Line 11-60** - Customize your skills:
```typescript
const skillCategories = [
  {
    icon: Code2, // Options: Code2, Database, Palette, Zap, Brain, Server, Smartphone, TrendingUp
    title: 'Your Skill Category',
    skills: ['Skill 1', 'Skill 2', 'Skill 3', 'Skill 4', 'Skill 5'],
    color: 'from-blue-500 to-cyan-500', // Choose your gradient
  },
  // Add 6-8 categories for best layout
]
```

**Available Color Gradients:**
- `from-blue-500 to-cyan-500` - Blue to Cyan
- `from-green-500 to-emerald-500` - Green to Emerald
- `from-purple-500 to-pink-500` - Purple to Pink
- `from-orange-500 to-amber-500` - Orange to Amber
- `from-red-500 to-rose-500` - Red to Rose
- `from-indigo-500 to-purple-500` - Indigo to Purple
- `from-teal-500 to-cyan-500` - Teal to Cyan
- `from-yellow-500 to-orange-500` - Yellow to Orange

### 5. Ideas in Real-Time Videos

**File: `components/IdeasInRealTime.tsx`**

**Line 6-39** - Add your video clips:
```typescript
const ideaClips = [
  {
    id: 1,
    title: 'Your Video Title',
    duration: '2:15',
    thumbnail: 'https://your-thumbnail-url.com/thumb.jpg',
    description: 'What this video shows and why it matters',
    outcome: 'The result or impact',
    projectLink: '#projects', // Link to related project
  },
  // Add 3-6 video clips
]
```

### 6. Contact Information

**File: `components/Contact.tsx`**

**Line 9-28** - Update social links:
```typescript
const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/YOUR_USERNAME',
    color: 'hover:text-white',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/YOUR_USERNAME',
    color: 'hover:text-blue-400',
  },
  // ... update all links
]
```

**Line 137-151** - Update contact details:
```typescript
<div className="space-y-4">
  <div className="flex items-center gap-3">
    <Mail className="text-primary" size={20} />
    <span className="text-gray-300">your.email@example.com</span>
  </div>
  <div className="flex items-center gap-3">
    <span className="text-primary font-semibold">Location:</span>
    <span className="text-gray-300">Your City, Country</span>
  </div>
</div>
```

## 🎨 Visual Customization

### Brand Colors

**File: `tailwind.config.ts`**

**Line 11-16** - Change your color scheme:
```typescript
colors: {
  primary: '#6366f1',    // Main brand color (buttons, highlights)
  secondary: '#8b5cf6',  // Secondary color (accents)
  accent: '#ec4899',     // Accent color (special elements)
  dark: '#0f172a',       // Background color
  'dark-lighter': '#1e293b', // Lighter background
}
```

**Color Inspiration:**
- **Blue Theme**: primary: '#3b82f6', secondary: '#06b6d4', accent: '#8b5cf6'
- **Purple Theme**: primary: '#8b5cf6', secondary: '#a855f7', accent: '#ec4899'
- **Green Theme**: primary: '#10b981', secondary: '#14b8a6', accent: '#22c55e'
- **Orange Theme**: primary: '#f97316', secondary: '#fb923c', accent: '#f59e0b'

### Fonts

**File: `app/globals.css`**

**Line 4** - Change fonts:
```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=Space+Grotesk:wght@400;500;600;700&display=swap');
```

Popular font combinations:
- **Modern**: Inter + Space Grotesk (current)
- **Classic**: Roboto + Montserrat
- **Elegant**: Playfair Display + Source Sans Pro
- **Tech**: Fira Code + IBM Plex Sans
- **Clean**: Work Sans + Karla

Then update in `tailwind.config.ts`:
```typescript
fontFamily: {
  sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
  display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
}
```

### Background Effects

**File: `components/Hero.tsx`**

**Line 31-37** - Adjust particle colors:
```typescript
const colors = ['#6366f1', '#8b5cf6', '#ec4899'] // Match your brand colors
this.color = colors[Math.floor(Math.random() * colors.length)]
```

**Line 45** - Adjust particle count (100 default):
```typescript
for (let i = 0; i < 100; i++) { // Reduce to 50 for better mobile performance
  particles.push(new Particle())
}
```

## 📱 Content Recommendations

### Project Descriptions
- **Length**: 2-3 sentences (30-50 words)
- **Format**: Problem + Solution + Result
- **Example**: "Legacy e-commerce platform suffered from poor UX. Redesigned entire interface with modern tech stack. Result: 60% increase in conversions and 50K+ active users."

### Metrics That Matter
- **Impact**: Percentage improvements, time saved, revenue generated
- **Users**: User count, downloads, active sessions
- **Performance**: Speed, uptime, ratings, lighthouse scores

### Images & Media

**Recommended Image Sizes:**
- **Project Thumbnails**: 800x600px (4:3 ratio)
- **Video Thumbnails**: 600x400px (3:2 ratio)
- **Hero Background**: 1920x1080px (16:9 ratio)

**Optimization:**
- Use WebP format for better performance
- Compress images (aim for < 200KB per image)
- Use Unsplash or your own high-quality photos
- Ensure images have good contrast with dark background

**Free Image Resources:**
- [Unsplash](https://unsplash.com) - Free high-res photos
- [Pexels](https://pexels.com) - Free stock photos
- [Pixabay](https://pixabay.com) - Free images and videos

## 🎯 Navigation

**File: `components/Navigation.tsx`**

**Line 6-12** - Customize menu items:
```typescript
const navItems = [
  { name: 'Home', href: '#hero' },
  { name: 'About', href: '#process' }, // Change "Process" to "About"
  { name: 'Work', href: '#projects' }, // Change "Projects" to "Work"
  { name: 'Blog', href: '/blog' }, // Add new sections
  { name: 'Contact', href: '#contact' },
]
```

## 🔧 Advanced Customization

### Animation Speed

**Global Animations** - File: `tailwind.config.ts`
```typescript
animation: {
  'gradient': 'gradient 8s linear infinite', // Change 8s to adjust speed
  'float': 'float 6s ease-in-out infinite',
  'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
}
```

### Smooth Scroll Settings

**File: `components/SmoothScroll.tsx`**
```typescript
const lenis = new Lenis({
  duration: 1.2,  // Scroll duration (1.0 = faster, 2.0 = slower)
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,  // Set to false to disable on desktop
})
```

### Process Timeline

**File: `components/Process.tsx`**

**Line 9-46** - Customize your process steps:
```typescript
const processSteps = [
  {
    id: 1,
    icon: Lightbulb, // Choose from: Lightbulb, Search, Layers, Rocket, Code2, etc.
    title: 'Your Step Name',
    description: 'Short description (5-7 words)',
    details: 'Detailed explanation of this phase (2-3 sentences)',
    color: 'from-yellow-500 to-orange-500',
  },
  // Add 4-6 steps for best results
]
```

## 📊 SEO Customization

**File: `app/layout.tsx`**

Add comprehensive metadata:
```typescript
export const metadata: Metadata = {
  title: 'Your Name | Job Title',
  description: 'Compelling 150-160 character description of what you do',
  keywords: ['keyword1', 'keyword2', 'keyword3'],
  authors: [{ name: 'Your Name' }],
  creator: 'Your Name',
  openGraph: {
    title: 'Your Name | Job Title',
    description: 'Social media description',
    url: 'https://yourdomain.com',
    siteName: 'Your Name',
    images: [
      {
        url: 'https://yourdomain.com/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Your Name | Job Title',
    description: 'Twitter description',
    creator: '@yourtwitterhandle',
    images: ['https://yourdomain.com/twitter-image.jpg'],
  },
}
```

## 🎬 Video Integration

To add actual videos instead of thumbnails:

**File: `components/IdeasInRealTime.tsx`**

Add video URL to clips:
```typescript
{
  id: 1,
  title: 'Video Title',
  videoUrl: 'https://youtube.com/embed/VIDEO_ID', // YouTube
  // or
  videoUrl: '/videos/my-video.mp4', // Self-hosted
  // ... rest of properties
}
```

Then in the component, replace the thumbnail with:
```tsx
<iframe
  src={clip.videoUrl}
  className="w-full h-full"
  allow="accelerometer; autoplay; clipboard-write; encrypted-media"
  allowFullScreen
/>
```

## ✅ Customization Checklist

Before deploying, ensure you've customized:

**Content:**
- [ ] Name and title in metadata
- [ ] Hero tagline and description
- [ ] All project details (minimum 3 projects)
- [ ] Skills categories (6-8 recommended)
- [ ] Video clips or remove section
- [ ] Contact information and social links
- [ ] Email address
- [ ] Resume download link

**Branding:**
- [ ] Brand colors
- [ ] Fonts
- [ ] Logo/favicon
- [ ] Images optimized and compressed

**Technical:**
- [ ] Meta tags for SEO
- [ ] Open Graph images
- [ ] Analytics setup
- [ ] Contact form endpoint

## 🆘 Need Help?

- Check the main [README.md](README.md) for general setup
- See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for deployment help
- Open an issue for specific problems

---

**Happy Customizing! 🎨**
