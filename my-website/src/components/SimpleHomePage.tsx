import { SimpleGlassCard } from "./SimpleGlassCard";
import { ArrowRight, Download, Mail, MapPin } from "lucide-react";

export function SimpleHomePage() {
  const skills = [
    "React", "TypeScript", "Next.js", "Tailwind CSS", "Node.js", "Python", 
    "Docker", "AWS", "Git", "Figma", "Adobe Creative Suite"
  ];

  return (
    <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <div className="grid lg:grid-cols-2 gap-8 items-center mb-16">
          <div className="space-y-6">
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl font-medium bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                Hello, I'm Alex
              </h1>
              <h2 className="text-xl md:text-2xl text-gray-300">
                Full Stack Developer & UI/UX Designer
              </h2>
            </div>
            
            <p className="text-lg text-gray-400 leading-relaxed">
              I create beautiful, functional, and user-centered digital experiences. 
              With a passion for clean code and innovative design, I bring ideas to life 
              through modern web technologies.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-6 py-3 flex items-center gap-2 justify-center transition-all duration-300">
                <ArrowRight className="w-4 h-4" />
                View My Work
              </button>
              <button className="border border-white/20 text-white hover:bg-white/10 rounded-full px-6 py-3 flex items-center gap-2 justify-center transition-all duration-300">
                <Download className="w-4 h-4" />
                Download CV
              </button>
            </div>

            <div className="flex items-center gap-4 text-sm text-gray-400">
              <div className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                San Francisco, CA
              </div>
              <div className="flex items-center gap-1">
                <Mail className="w-4 h-4" />
                Available for hire
              </div>
            </div>
          </div>

          <SimpleGlassCard className="relative overflow-hidden">
            <div className="aspect-square bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-orange-500/20 rounded-xl flex items-center justify-center">
              <div className="w-64 h-64 bg-gradient-to-br from-purple-400 via-pink-400 to-orange-400 rounded-full opacity-30 blur-3xl animate-pulse"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl">👨‍💻</div>
              </div>
            </div>
          </SimpleGlassCard>
        </div>

        {/* Skills Section */}
        <SimpleGlassCard className="mb-16">
          <h3 className="text-2xl font-medium text-white mb-6">Skills & Technologies</h3>
          <div className="flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <span 
                key={index} 
                className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 text-white border border-purple-500/30 rounded-full px-4 py-2 hover:from-purple-500/30 hover:to-pink-500/30 transition-all duration-300 text-sm"
              >
                {skill}
              </span>
            ))}
          </div>
        </SimpleGlassCard>

        {/* About Section */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <SimpleGlassCard>
            <h3 className="text-2xl font-medium text-white mb-4">About Me</h3>
            <p className="text-gray-300 leading-relaxed mb-4">
              I'm a passionate developer with 5+ years of experience building 
              scalable web applications and user interfaces. I love solving 
              complex problems and learning new technologies.
            </p>
            <p className="text-gray-300 leading-relaxed">
              When I'm not coding, you'll find me exploring photography, 
              hiking trails, or experimenting with new design trends.
            </p>
          </SimpleGlassCard>

          <SimpleGlassCard>
            <h3 className="text-2xl font-medium text-white mb-4">What I Do</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-medium text-purple-300 mb-2">Frontend Development</h4>
                <p className="text-gray-400 text-sm">React, Next.js, TypeScript, Tailwind CSS</p>
              </div>
              <div>
                <h4 className="font-medium text-pink-300 mb-2">Backend Development</h4>
                <p className="text-gray-400 text-sm">Node.js, Python, PostgreSQL, MongoDB</p>
              </div>
              <div>
                <h4 className="font-medium text-orange-300 mb-2">UI/UX Design</h4>
                <p className="text-gray-400 text-sm">Figma, Adobe XD, Prototyping, User Research</p>
              </div>
            </div>
          </SimpleGlassCard>
        </div>

        {/* CTA Section */}
        <SimpleGlassCard className="text-center">
          <h3 className="text-2xl font-medium text-white mb-4">Let's Work Together</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            I'm always excited to take on new challenges and collaborate on interesting projects. 
            Let's create something amazing together!
          </p>
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-full px-8 py-3 mx-auto flex items-center gap-2 transition-all duration-300">
            <Mail className="w-4 h-4" />
            Get In Touch
          </button>
        </SimpleGlassCard>
      </div>
    </div>
  );
}