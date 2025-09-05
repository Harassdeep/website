import { useState } from "react";

// Type definitions
interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

interface GlassCardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
}

// Simple Navigation Component
function Navigation({
  currentPage,
  onNavigate,
}: NavigationProps) {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Projects", id: "projects" },
    { name: "Blog", id: "blog" },
  ];

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        backgroundColor: "rgba(0, 0, 0, 0.2)",
        borderBottom: "1px solid rgba(255, 255, 255, 0.1)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          margin: "0 auto",
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "64px",
        }}
      >
        <div
          style={{
            fontSize: "20px",
            fontWeight: 500,
            background:
              "linear-gradient(to right, #a855f7, #ec4899)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            color: "transparent",
          }}
        >
          Portfolio
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              style={{
                padding: "8px 16px",
                borderRadius: "24px",
                border: "none",
                backgroundColor:
                  currentPage === item.id
                    ? "rgba(139, 92, 246, 0.2)"
                    : "transparent",
                color:
                  currentPage === item.id
                    ? "#c4b5fd"
                    : "#d1d5db",
                cursor: "pointer",
                transition: "all 0.3s ease",
                fontSize: "14px",
                fontWeight: 500,
                outline: "none",
              }}
              onMouseEnter={(e) => {
                if (currentPage !== item.id) {
                  (
                    e.target as HTMLButtonElement
                  ).style.backgroundColor =
                    "rgba(255, 255, 255, 0.1)";
                  (e.target as HTMLButtonElement).style.color =
                    "#ffffff";
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== item.id) {
                  (
                    e.target as HTMLButtonElement
                  ).style.backgroundColor = "transparent";
                  (e.target as HTMLButtonElement).style.color =
                    "#d1d5db";
                }
              }}
            >
              {item.name}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

// Glass Card Component
function GlassCard({ children, style = {} }: GlassCardProps) {
  return (
    <div
      style={{
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        border: "1px solid rgba(255, 255, 255, 0.2)",
        borderRadius: "16px",
        padding: "24px",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
        transition: "all 0.3s ease",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

// Home Page Component
function HomePage() {
  const skills = [
    "React",
    "TypeScript",
    "Next.js",
    "Tailwind CSS",
    "Node.js",
    "Python",
    "Docker",
    "AWS",
    "Git",
    "Figma",
    "Adobe Creative Suite",
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        paddingTop: "80px",
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingBottom: "16px",
      }}
    >
      <div style={{ maxWidth: "1152px", margin: "0 auto" }}>
        {/* Hero Section */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr",
            gap: "32px",
            alignItems: "center",
            marginBottom: "64px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
            }}
          >
            <div>
              <h1
                style={{
                  fontSize: "48px",
                  fontWeight: 500,
                  background:
                    "linear-gradient(to right, #a855f7, #ec4899, #f97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                  marginBottom: "16px",
                  lineHeight: 1.2,
                  margin: "0 0 16px 0",
                }}
              >
                Hello, I'm Alex
              </h1>
              <h2
                style={{
                  fontSize: "24px",
                  color: "#d1d5db",
                  marginBottom: "24px",
                  margin: "0 0 24px 0",
                  fontWeight: 400,
                }}
              >
                Full Stack Developer & UI/UX Designer
              </h2>
            </div>

            <p
              style={{
                fontSize: "18px",
                color: "#9ca3af",
                lineHeight: 1.7,
                marginBottom: "24px",
                margin: "0 0 24px 0",
              }}
            >
              I create beautiful, functional, and user-centered
              digital experiences. With a passion for clean code
              and innovative design, I bring ideas to life
              through modern web technologies.
            </p>

            <div
              style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap",
              }}
            >
              <button
                style={{
                  background:
                    "linear-gradient(to right, #8b5cf6, #ec4899)",
                  color: "white",
                  borderRadius: "24px",
                  padding: "12px 24px",
                  border: "none",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: 500,
                  transition: "all 0.3s ease",
                  outline: "none",
                }}
              >
                View My Work
              </button>
              <button
                style={{
                  border: "1px solid rgba(255, 255, 255, 0.2)",
                  color: "white",
                  backgroundColor: "transparent",
                  borderRadius: "24px",
                  padding: "12px 24px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: 500,
                  transition: "all 0.3s ease",
                  outline: "none",
                }}
                onMouseEnter={(e) => {
                  (
                    e.target as HTMLButtonElement
                  ).style.backgroundColor =
                    "rgba(255, 255, 255, 0.1)";
                }}
                onMouseLeave={(e) => {
                  (
                    e.target as HTMLButtonElement
                  ).style.backgroundColor = "transparent";
                }}
              >
                Download CV
              </button>
            </div>
          </div>

          <GlassCard
            style={{ position: "relative", overflow: "hidden" }}
          >
            <div
              style={{
                aspectRatio: "1",
                background:
                  "linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2), rgba(249, 115, 22, 0.2))",
                borderRadius: "12px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <div
                style={{
                  width: "256px",
                  height: "256px",
                  background:
                    "linear-gradient(135deg, #a855f7, #ec4899, #f97316)",
                  borderRadius: "50%",
                  opacity: 0.3,
                  filter: "blur(48px)",
                  position: "absolute",
                }}
              ></div>
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  bottom: 0,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "60px",
                }}
              >
                👨‍💻
              </div>
            </div>
          </GlassCard>
        </div>

        {/* Skills Section */}
        <GlassCard style={{ marginBottom: "64px" }}>
          <h3
            style={{
              fontSize: "24px",
              fontWeight: 500,
              color: "white",
              marginBottom: "24px",
              margin: "0 0 24px 0",
            }}
          >
            Skills & Technologies
          </h3>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "12px",
            }}
          >
            {skills.map((skill, index) => (
              <span
                key={index}
                style={{
                  background:
                    "linear-gradient(to right, rgba(139, 92, 246, 0.2), rgba(236, 72, 153, 0.2))",
                  color: "white",
                  border: "1px solid rgba(139, 92, 246, 0.3)",
                  borderRadius: "24px",
                  padding: "8px 16px",
                  fontSize: "14px",
                  transition: "all 0.3s ease",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </GlassCard>

        {/* CTA Section */}
        <GlassCard style={{ textAlign: "center" }}>
          <h3
            style={{
              fontSize: "24px",
              fontWeight: 500,
              color: "white",
              marginBottom: "16px",
              margin: "0 0 16px 0",
            }}
          >
            Let's Work Together
          </h3>
          <p
            style={{
              color: "#d1d5db",
              marginBottom: "24px",
              maxWidth: "640px",
              margin: "0 auto 24px auto",
            }}
          >
            I'm always excited to take on new challenges and
            collaborate on interesting projects. Let's create
            something amazing together!
          </p>
          <button
            style={{
              background:
                "linear-gradient(to right, #8b5cf6, #ec4899)",
              color: "white",
              borderRadius: "24px",
              padding: "12px 32px",
              border: "none",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: 500,
              transition: "all 0.3s ease",
              outline: "none",
            }}
          >
            Get In Touch
          </button>
        </GlassCard>
      </div>
    </div>
  );
}

// Projects Page Component
function ProjectsPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        paddingTop: "80px",
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingBottom: "16px",
      }}
    >
      <div style={{ maxWidth: "1152px", margin: "0 auto" }}>
        <div
          style={{ textAlign: "center", marginBottom: "64px" }}
        >
          <h1
            style={{
              fontSize: "48px",
              fontWeight: 500,
              background:
                "linear-gradient(to right, #a855f7, #ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              marginBottom: "24px",
              margin: "0 0 24px 0",
            }}
          >
            My Projects
          </h1>
          <p
            style={{
              fontSize: "20px",
              color: "#d1d5db",
              maxWidth: "768px",
              margin: "0 auto",
            }}
          >
            A collection of work that showcases my skills in
            full-stack development, UI/UX design, and
            problem-solving across various industries and
            technologies.
          </p>
        </div>

        <GlassCard>
          <h3
            style={{
              fontSize: "24px",
              fontWeight: 500,
              color: "white",
              marginBottom: "16px",
              margin: "0 0 16px 0",
            }}
          >
            Featured Projects Coming Soon
          </h3>
          <p
            style={{
              color: "#d1d5db",
              marginBottom: "24px",
              margin: "0 0 24px 0",
            }}
          >
            I'm currently working on several exciting projects
            that will be showcased here soon. Each project
            demonstrates different aspects of modern web
            development and design.
          </p>
          <div
            style={{
              display: "grid",
              gap: "16px",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(250px, 1fr))",
            }}
          >
            {[
              "SaaS Dashboard",
              "E-commerce Platform",
              "Mobile App",
            ].map((project, index) => (
              <div
                key={index}
                style={{
                  padding: "20px",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "120px",
                    backgroundColor: "rgba(139, 92, 246, 0.1)",
                    borderRadius: "8px",
                    marginBottom: "16px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "24px",
                  }}
                >
                  🚀
                </div>
                <h4
                  style={{
                    color: "white",
                    marginBottom: "8px",
                    fontSize: "16px",
                    margin: "0 0 8px 0",
                    fontWeight: 500,
                  }}
                >
                  {project}
                </h4>
                <p
                  style={{
                    color: "#9ca3af",
                    fontSize: "14px",
                    margin: "0",
                  }}
                >
                  Coming soon...
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// Blog Page Component
function BlogPage() {
  return (
    <div
      style={{
        minHeight: "100vh",
        paddingTop: "80px",
        paddingLeft: "16px",
        paddingRight: "16px",
        paddingBottom: "16px",
      }}
    >
      <div style={{ maxWidth: "1152px", margin: "0 auto" }}>
        <div
          style={{ textAlign: "center", marginBottom: "64px" }}
        >
          <h1
            style={{
              fontSize: "48px",
              fontWeight: 500,
              background:
                "linear-gradient(to right, #a855f7, #ec4899)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent",
              marginBottom: "24px",
              margin: "0 0 24px 0",
            }}
          >
            Blog & Insights
          </h1>
          <p
            style={{
              fontSize: "20px",
              color: "#d1d5db",
              maxWidth: "768px",
              margin: "0 auto",
            }}
          >
            Sharing thoughts, tutorials, and insights about web
            development, design, and the latest trends in
            technology.
          </p>
        </div>

        <GlassCard>
          <h3
            style={{
              fontSize: "24px",
              fontWeight: 500,
              color: "white",
              marginBottom: "16px",
              margin: "0 0 16px 0",
            }}
          >
            Articles Coming Soon
          </h3>
          <p
            style={{
              color: "#d1d5db",
              marginBottom: "24px",
              margin: "0 0 24px 0",
            }}
          >
            I'm preparing insightful articles about modern web
            development, design patterns, and technology trends.
            Stay tuned for quality content!
          </p>
          <div style={{ display: "grid", gap: "16px" }}>
            {[
              "Building Scalable React Applications",
              "The Art of Glassmorphism in Web Design",
              "TypeScript Best Practices",
            ].map((title, index) => (
              <div
                key={index}
                style={{
                  padding: "20px",
                  backgroundColor: "rgba(255, 255, 255, 0.05)",
                  border: "1px solid rgba(255, 255, 255, 0.1)",
                  borderRadius: "12px",
                }}
              >
                <h4
                  style={{
                    color: "white",
                    marginBottom: "8px",
                    fontSize: "18px",
                    margin: "0 0 8px 0",
                    fontWeight: 500,
                  }}
                >
                  {title}
                </h4>
                <p
                  style={{
                    color: "#9ca3af",
                    fontSize: "14px",
                    marginBottom: "12px",
                    margin: "0 0 12px 0",
                  }}
                >
                  An in-depth guide covering modern techniques
                  and best practices.
                </p>
                <span
                  style={{
                    color: "#a855f7",
                    fontSize: "14px",
                    fontWeight: 500,
                  }}
                >
                  Coming soon →
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// Main App Component
export default function App() {
  const [currentPage, setCurrentPage] = useState("home");

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "projects":
        return <ProjectsPage />;
      case "blog":
        return <BlogPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div style={{ minHeight: "100vh" }}>
      <Navigation
        currentPage={currentPage}
        onNavigate={setCurrentPage}
      />
      {renderPage()}
    </div>
  );
}