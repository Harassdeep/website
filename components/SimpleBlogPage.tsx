import { SimpleGlassCard } from "./SimpleGlassCard";
import { Clock, Calendar, ArrowRight, Search, Tag } from "lucide-react";

export function SimpleBlogPage() {
  const blogPosts = [
    {
      title: "Building Scalable React Applications with Modern Architecture",
      excerpt: "Learn how to structure React applications for maintainability and scalability using modern patterns like micro-frontends, state management, and component architecture.",
      image: "https://images.unsplash.com/photo-1722596627369-a743837c7176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU3MDU0NjAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "React",
      readTime: "8 min read",
      date: "Dec 15, 2024",
      featured: true
    },
    {
      title: "The Art of Glassmorphism in Web Design",
      excerpt: "Explore the glassmorphism design trend and how to implement it effectively in your web projects using CSS and modern frameworks.",
      image: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjB0aGlua2luZyUyMHByb2Nlc3N8ZW58MXx8fHwxNzU3MDQ4NTkyfDA&ixlib=rb-4.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Design",
      readTime: "5 min read",
      date: "Dec 10, 2024",
      featured: true
    },
    {
      title: "TypeScript Best Practices for Large Codebases",
      excerpt: "Discover essential TypeScript patterns and practices that will help you maintain type safety and developer productivity in enterprise applications.",
      image: "https://images.unsplash.com/photo-1653564142048-d5af2cf9b50f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTcwMjU2MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "TypeScript",
      readTime: "12 min read",
      date: "Dec 5, 2024",
      featured: false
    },
    {
      title: "Optimizing Web Performance with Next.js 14",
      excerpt: "A comprehensive guide to leveraging Next.js 14's new features for building lightning-fast web applications with optimal SEO and user experience.",
      image: "https://images.unsplash.com/photo-1722596627369-a743837c7176?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudCUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU3MDU0NjAxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Next.js",
      readTime: "10 min read",
      date: "Nov 28, 2024",
      featured: false
    },
    {
      title: "CSS Grid vs Flexbox: When to Use What",
      excerpt: "A practical comparison of CSS Grid and Flexbox with real-world examples and use cases to help you choose the right layout method.",
      image: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjB0aGlua2luZyUyMHByb2Nlc3N8ZW58MXx8fHwxNzU3MDQ4NTkyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "CSS",
      readTime: "6 min read",
      date: "Nov 20, 2024",
      featured: false
    },
    {
      title: "Building RESTful APIs with Node.js and Express",
      excerpt: "Learn how to create robust, scalable REST APIs using Node.js, Express, and modern development patterns including authentication and validation.",
      image: "https://images.unsplash.com/photo-1653564142048-d5af2cf9b50f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2RpbmclMjBwcm9ncmFtbWluZyUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NTcwMjU2MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      category: "Backend",
      readTime: "15 min read",
      date: "Nov 15, 2024",
      featured: false
    }
  ];

  const categories = ["All", "React", "Design", "TypeScript", "Next.js", "CSS", "Backend"];
  const featuredPosts = blogPosts.filter(post => post.featured);
  const recentPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-medium bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
            Blog & Insights
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-8">
            Sharing thoughts, tutorials, and insights about web development, design, 
            and the latest trends in technology.
          </p>
          
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row gap-4 items-center justify-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <input 
                type="text"
                placeholder="Search articles..." 
                className="pl-10 w-64 bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
              />
            </div>
            <div className="flex gap-2 flex-wrap">
              {categories.map((category) => (
                <button 
                  key={category}
                  className="border border-white/20 text-gray-300 hover:bg-white/10 hover:text-white rounded-full px-3 py-1 transition-colors text-sm"
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Featured Posts */}
        <div className="mb-16">
          <h2 className="text-2xl font-medium text-white mb-8 flex items-center gap-2">
            <Tag className="w-5 h-5 text-purple-400" />
            Featured Articles
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredPosts.map((post, index) => (
              <SimpleGlassCard key={index} className="group hover:scale-[1.02] transition-all duration-300">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute top-4 left-4">
                    <span className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0 rounded-full px-3 py-1 text-xs">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-4 text-sm text-gray-400 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readTime}
                  </div>
                </div>
                
                <h3 className="text-xl font-medium text-white mb-3 leading-tight">{post.title}</h3>
                <p className="text-gray-300 mb-6 leading-relaxed">{post.excerpt}</p>
                
                <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-6 py-3 flex items-center gap-2 transition-all duration-300">
                  Read More
                  <ArrowRight className="w-4 h-4" />
                </button>
              </SimpleGlassCard>
            ))}
          </div>
        </div>

        {/* Recent Posts */}
        <div className="mb-16">
          <h2 className="text-2xl font-medium text-white mb-8">Recent Articles</h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {recentPosts.map((post, index) => (
              <SimpleGlassCard key={index} className="group hover:scale-[1.02] transition-all duration-300">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-black/50 text-white border-0 text-xs rounded-full px-2 py-1">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center gap-3 text-xs text-gray-400 mb-2">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-3 h-3" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {post.readTime}
                  </div>
                </div>
                
                <h3 className="text-lg font-medium text-white mb-3 leading-tight line-clamp-2">{post.title}</h3>
                <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-3">{post.excerpt}</p>
                
                <button className="text-purple-300 hover:text-white transition-colors duration-200 font-medium text-sm">
                  Read More →
                </button>
              </SimpleGlassCard>
            ))}
          </div>
        </div>

        {/* Newsletter CTA */}
        <SimpleGlassCard className="text-center">
          <h3 className="text-2xl font-medium text-white mb-4">Stay Updated</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            Get notified when I publish new articles about web development, design, and technology.
            No spam, just quality content delivered to your inbox.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input 
              type="email"
              placeholder="Enter your email..." 
              className="flex-1 bg-white/10 border border-white/20 text-white placeholder-gray-400 rounded-full px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
            <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-6 py-3 transition-all duration-300">
              Subscribe
            </button>
          </div>
        </SimpleGlassCard>
      </div>
    </div>
  );
}