import { useState } from "react";
import { FaYoutube, FaLinkedin, FaInstagram } from "react-icons/fa";
import BlogPage from "./pages/BlogPage";
import SingleBlog from "./pages/SingleBlog";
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
function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const navItems = [
    { name: "Home", id: "home" },
    { name: "Projects", id: "projects" },
    { name: "Blog", id: "blog" },
    { name: "Photography", id: "photography" }, // new tab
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
            background: "linear-gradient(to right, #a855f7, #ec4899)",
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
                color: currentPage === item.id ? "#c4b5fd" : "#d1d5db",
                cursor: "pointer",
                transition: "all 0.3s ease",
                fontSize: "14px",
                fontWeight: 500,
                outline: "none",
              }}
              onMouseEnter={(e) => {
                if (currentPage !== item.id) {
                  (e.target as HTMLButtonElement).style.backgroundColor =
                    "rgba(255, 255, 255, 0.1)";
                  (e.target as HTMLButtonElement).style.color = "#ffffff";
                }
              }}
              onMouseLeave={(e) => {
                if (currentPage !== item.id) {
                  (e.target as HTMLButtonElement).style.backgroundColor =
                    "transparent";
                  (e.target as HTMLButtonElement).style.color = "#d1d5db";
                }
              }}
            >
              {item.name}
            </button>
          ))}
          {/* Social Icons */}
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginLeft: "24px" }}>
            <a
              href="https://www.instagram.com/_nothxrxssdeep__/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#d1d5db",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
              }}
              aria-label="Instagram"
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#E1306C";
                const icon = e.currentTarget.querySelector("svg");
                if (icon) icon.style.color = "#E1306C";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#d1d5db";
                const icon = e.currentTarget.querySelector("svg");
                if (icon) icon.style.color = "#d1d5db";
              }}
            >
              <FaInstagram size={24} color="#d1d5db" />
            </a>
            <a
              href="https://youtube.com/@harshdeepchhabra720"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#d1d5db",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
              }}
              aria-label="YouTube"
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#ff0000";
                const icon = e.currentTarget.querySelector("svg");
                if (icon) icon.style.color = "#ff0000";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#d1d5db";
                const icon = e.currentTarget.querySelector("svg");
                if (icon) icon.style.color = "#d1d5db";
              }}
            >
              <FaYoutube size={24} color="#d1d5db" />
            </a>
            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#d1d5db",
                transition: "all 0.3s ease",
                display: "flex",
                alignItems: "center",
              }}
              aria-label="LinkedIn"
              onMouseEnter={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#0a66c2";
                const icon = e.currentTarget.querySelector("svg");
                if (icon) icon.style.color = "#0a66c2";
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLAnchorElement).style.color = "#d1d5db";
                const icon = e.currentTarget.querySelector("svg");
                if (icon) icon.style.color = "#d1d5db";
              }}
            >
              <FaLinkedin size={24} color="#d1d5db" />
            </a>
          </div>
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
    "Mathematica",
    "ML (ScikitLearn)",
    "DFT (Multiple Softwares",
    "Tight Binding",
    "Kwant",
    "Python",
    "C/C++",
    "Fortran/Bash",
    "LAMMPS",
    "Scientific Writing",
    "CCDC",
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
            display: "flex", // change grid → flex
            flexDirection: "column", // vertical stacking
            alignItems: "center", // horizontal centering
            justifyContent: "center", // vertical centering within this section
            minHeight: "calc(100vh - 80px)", // full viewport minus nav height
            gap: "32px",
            marginBottom: "64px",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "24px",
              alignItems: "center", // centers headings, paragraph, buttons horizontally
              textAlign: "center", // ensures text is centered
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
                  margin: "-160px 0 16px 0",
                }}
              >
                Hello, I'm Harsh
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
                Physics Major with an interest in Art and Literature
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
              I work on Computational Physics/Chemistry using methods like
              Density Functional Theory, Molecular Modelling and Swarm
              Optimizations. I also work on Physical systems with interesting
              topological phases and have a varried experience from experimental
              side of things to theoretical side of things with an emphasis on
              Computation and Modelling
            </p>

            <div
              style={{
                display: "flex",
                gap: "16px",
                flexWrap: "wrap",
                justifyContent: "center", // centers buttons
              }}
            >
              <button
                style={{
                  background: "linear-gradient(to right, #8b5cf6, #ec4899)",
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
                Download Curriculum Vitae
              </button>
            </div>
          </div>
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
            I'm always excited to discuss about topics of Science, Art and Literature with people, so if you're interested contact me
          </p>
          <button
            style={{
              background: "linear-gradient(to right, #8b5cf6, #ec4899)",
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
            onClick={() =>
              window.open("https://www.instagram.com/_nothxrxssdeep__/", "_blank", "noopener,noreferrer")
            }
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
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <h1
            style={{
              fontSize: "48px",
              fontWeight: 500,
              background: "linear-gradient(to right, #a855f7, #ec4899)",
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
            A collection of work that showcases my skills in Theoretical and Computational Physics.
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
            Brewing Projects
          </h3>
          <p
            style={{
              color: "#d1d5db",
              marginBottom: "24px",
              margin: "0 0 24px 0",
            }}
          >
            I'm currently working on several exciting projects that will be
            showcased here soon. Each project demonstrates different aspects of
            modern web development and design.
          </p>
          <div
            style={{
              display: "grid",
              gap: "16px",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            }}
          >
            {["DFT+GW Implementation of Elements", "Machine Learning method for Spin Crossover Systems", "Tight Binding method for Sn100 surface alloys"].map(
              (project, index) => (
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
              ),
            )}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// Blog Page Component
{/*function BlogPage() {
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
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <h1
            style={{
              fontSize: "48px",
              fontWeight: 500,
              background: "linear-gradient(to right, #a855f7, #ec4899)",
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
            Sharing thoughts, tutorials, and insights about web development,
            design, and the latest trends in technology.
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
            I'm preparing insightful articles about modern web development,
            design patterns, and technology trends. Stay tuned for quality
            content!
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
                  An in-depth guide covering modern techniques and best
                  practices.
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
}*/}

// Photography Page

function PhotographyPage() {
  // Example: an array of uploaded photos with captions
  const photos = [
    { src: "/blog33.jpg", caption: "Abstraction" },
    { src: "/pic2.JPG", caption: "Piano" },
    { src: "/pic3.jpg", caption: "Art" },
    // You can later make this dynamic or uploadable
  ];

  return (
    <div style={{ minHeight: "100vh", paddingTop: "80px", padding: "0 16px" }}>
      <div
        style={{ maxWidth: "1152px", margin: "0 auto", textAlign: "center" }}
      >
        <h1
          style={{
            fontSize: "48px",
            fontWeight: 500,
            background: "linear-gradient(to right, #a855f7, #ec4899)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "32px",
          }}
        >
          Photography
        </h1>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "24px",
          }}
        >
          {photos.map((photo, index) => (
            <div
              key={index}
              style={{
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 10px 15px rgba(0,0,0,0.1)",
              }}
            >
              <img
                src={photo.src}
                alt={photo.caption}
                style={{ width: "100%", display: "block" }}
              />
              <p
                style={{
                  padding: "8px 12px",
                  backgroundColor: "rgba(0,0,0,0.6)",
                  color: "white",
                  fontSize: "14px",
                }}
              >
                {photo.caption}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [activeBlogId, setActiveBlogId] = useState<string | null>(null);

  // Handler for navigation bar: always clear activeBlogId (exit SingleBlog view)
  const handleNavigate = (page: string) => {
    setCurrentPage(page);
    setActiveBlogId(null);
  };

  const renderPage = () => {
    if (activeBlogId) {
      return <SingleBlog blogId={activeBlogId} onBack={() => setActiveBlogId(null)} />;
    }

    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "projects":
        return <ProjectsPage />;
      case "blog":
        return <BlogPage onOpenBlog={(id) => setActiveBlogId(id)} />;
      case "photography":
        return <PhotographyPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="bg-gray-900 text-white" style={{ minHeight: "100vh" }}>
      {/* Navigation stays fixed */}
      <Navigation currentPage={currentPage} onNavigate={handleNavigate} />
      
      {/* Page content with top padding to clear nav */}
      <div style={{ paddingTop: "100px" }}>
        {renderPage()}
      </div>
    </div>
  );
}
