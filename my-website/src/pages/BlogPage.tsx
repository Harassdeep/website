import { useState } from "react";
import { GlassCard } from "../components/GlassCard";
import blogs from "../data/blogs.json";

interface BlogPageProps {
  onOpenBlog: (id: string) => void;
}

export default function BlogPage({ onOpenBlog }: BlogPageProps) {
  return (
    <div style={{ minHeight: "100vh", paddingTop: "160px", padding: "0 16px" }}>
      {/* Container */}
      <div
        style={{ maxWidth: "1152px", margin: "0 auto", textAlign: "center" }}
      >
        {/* Page Title */}
        <h1
          style={{
            fontSize: "48px",
            fontWeight: 500,
            background: "linear-gradient(to right, #a855f7, #ec4899)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            marginBottom: "24px",
          }}
        >
          Blog & Insights
        </h1>
        <p
          style={{
            fontSize: "20px",
            color: "#d1d5db",
            maxWidth: "768px",
            margin: "0 auto 48px auto",
          }}
        >
          Read my latest articles, tutorials, and insights on development,
          design, and technology trends.
        </p>

        {/* Blog Cards */}
        <div
          style={{
            display: "grid",
            gap: "24px",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          }}
        >
          {blogs.map((blog) => (
            <GlassCard key={blog.id}>
              <div
                style={{
                  cursor: "pointer",
                  borderRadius: "16px", // Rounded corners
                  padding: "24px",
                  border: "1px solid rgba(255, 255, 255, 0.2)", // Visible rounded corner border
                }}
              >
                <h4
                  style={{
                    color: "white",
                    marginBottom: "8px",
                    fontSize: "18px",
                    fontWeight: 500,
                  }}
                >
                  {blog.title}
                </h4>
                <p
                  style={{
                    color: "#9ca3af",
                    fontSize: "14px",
                    marginBottom: "12px",
                  }}
                >
                  {blog.excerpt}
                </p>
                <button
                  onClick={() => onOpenBlog(blog.id)}
                  style={{
                    color: "#a855f7",
                    fontWeight: 500,
                    border: "none",
                    background: "transparent",
                    cursor: "pointer",
                  }}
                >
                  Read →
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
