import { GlassCard } from "./GlassCard";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { ExternalLink, Github, Calendar } from "lucide-react";

export function ProjectsPage() {
  const projects = [
    {
      title: "SaaS Analytics Dashboard",
      description: "A comprehensive analytics dashboard for SaaS companies with real-time data visualization, user behavior tracking, and automated reporting features.",
      image: "https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBhcHBsaWNhdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTcwNzAxNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["React", "TypeScript", "Chart.js", "Node.js", "PostgreSQL"],
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      date: "Dec 2024",
      featured: true
    },
    {
      title: "Mobile Fitness App",
      description: "Cross-platform mobile application for fitness tracking with workout plans, nutrition monitoring, and social features for community engagement.",
      image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzU3MDczNjc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["React Native", "Firebase", "Redux", "Expo"],
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      date: "Nov 2024",
      featured: false
    },
    {
      title: "E-commerce Platform",
      description: "Modern e-commerce solution with advanced search, personalized recommendations, secure payment processing, and inventory management.",
      image: "https://images.unsplash.com/photo-1694599048261-a1de00f0117e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlLWNvbW1lcmNlJTIwd2Vic2l0ZSUyMGRlc2lnbnxlbnwxfHx8fDE3NTcwMDc1NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["Next.js", "Tailwind CSS", "Stripe", "MongoDB", "Vercel"],
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      date: "Oct 2024",
      featured: true
    },
    {
      title: "AI Content Generator",
      description: "Intelligent content creation tool powered by AI that helps users generate blog posts, social media content, and marketing copy.",
      image: "https://images.unsplash.com/photo-1665470909939-959569b20021?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjB3ZWIlMjBhcHBsaWNhdGlvbiUyMGRhc2hib2FyZHxlbnwxfHx8fDE3NTcwNzAxNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["Vue.js", "Python", "OpenAI API", "FastAPI", "AWS"],
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      date: "Sep 2024",
      featured: false
    },
    {
      title: "Real Estate Platform",
      description: "Comprehensive real estate platform with property listings, virtual tours, mortgage calculator, and advanced search filters.",
      image: "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2UlMjBkZXNpZ258ZW58MXx8fHwxNzU3MDczNjc1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["React", "Mapbox", "GraphQL", "Node.js", "Docker"],
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      date: "Aug 2024",
      featured: false
    },
    {
      title: "Learning Management System",
      description: "Educational platform with course creation tools, progress tracking, interactive quizzes, and collaborative learning features.",
      image: "https://images.unsplash.com/photo-1694599048261-a1de00f0117e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlLWNvbW1lcmNlJTIwd2Vic2l0ZSUyMGRlc2lnbnxlbnwxfHx8fDE3NTcwMDc1NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      technologies: ["Angular", "NestJS", "MySQL", "WebRTC", "Azure"],
      githubUrl: "https://github.com",
      liveUrl: "https://demo.com",
      date: "Jul 2024",
      featured: true
    }
  ];

  const featuredProjects = projects.filter(project => project.featured);
  const otherProjects = projects.filter(project => !project.featured);

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-medium bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6">
            My Projects
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            A collection of work that showcases my skills in full-stack development, 
            UI/UX design, and problem-solving across various industries and technologies.
          </p>
        </div>

        {/* Featured Projects */}
        <div className="mb-16">
          <h2 className="text-2xl font-medium text-white mb-8">Featured Projects</h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {featuredProjects.map((project, index) => (
              <GlassCard key={index} className="group hover:scale-[1.02] transition-all duration-300">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-xl font-medium text-white">{project.title}</h3>
                  <div className="flex items-center gap-1 text-sm text-gray-400">
                    <Calendar className="w-4 h-4" />
                    {project.date}
                  </div>
                </div>
                
                <p className="text-gray-300 mb-4 leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary"
                      className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border border-purple-500/30 rounded-full text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>
                
                <div className="flex gap-3">
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-4 py-2 text-sm flex items-center gap-2 transition-all duration-300"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="border border-white/20 text-white hover:bg-white/10 rounded-full px-4 py-2 text-sm flex items-center gap-2 transition-all duration-300"
                  >
                    <Github className="w-4 h-4" />
                    Code
                  </a>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* Other Projects */}
        <div className="mb-16">
          <h2 className="text-2xl font-medium text-white mb-8">Other Projects</h2>
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {otherProjects.map((project, index) => (
              <GlassCard key={index} className="group hover:scale-[1.02] transition-all duration-300">
                <div className="relative overflow-hidden rounded-xl mb-4">
                  <ImageWithFallback
                    src={project.image}
                    alt={project.title}
                    className="w-full h-40 object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                </div>
                
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-medium text-white">{project.title}</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Calendar className="w-3 h-3" />
                    {project.date}
                  </div>
                </div>
                
                <p className="text-gray-300 text-sm mb-4 leading-relaxed line-clamp-3">{project.description}</p>
                
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.technologies.slice(0, 3).map((tech, techIndex) => (
                    <Badge 
                      key={techIndex} 
                      variant="secondary"
                      className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border border-purple-500/30 rounded-full text-xs"
                    >
                      {tech}
                    </Badge>
                  ))}
                  {project.technologies.length > 3 && (
                    <Badge 
                      variant="secondary"
                      className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border border-purple-500/30 rounded-full text-xs"
                    >
                      +{project.technologies.length - 3}
                    </Badge>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <a 
                    href={project.liveUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-3 py-2 text-xs flex items-center gap-1 justify-center transition-all duration-300"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Demo
                  </a>
                  <a 
                    href={project.githubUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="border border-white/20 text-white hover:bg-white/10 rounded-full px-3 py-2 text-xs flex items-center justify-center transition-all duration-300"
                  >
                    <Github className="w-3 h-3" />
                  </a>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <GlassCard className="text-center">
          <h3 className="text-2xl font-medium text-white mb-4">Have a Project in Mind?</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            I'm always interested in new opportunities and challenging projects. 
            Let's discuss how we can bring your ideas to life!
          </p>
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-8 py-3 transition-all duration-300">
            Start a Project
          </button>
        </GlassCard>
      </div>
    </div>
  );
}