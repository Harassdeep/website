import { GlassCard } from "../components/GlassCard";
import blogs from "../data/blogs.json";

interface SingleBlogProps {
  blogId: string;
  onBack: () => void;
}

export default function SingleBlog({ blogId, onBack }: SingleBlogProps) {
  const blog = blogs.find((b) => b.id === blogId);
  if (!blog) return <div>Blog not found</div>;

  return (
    <div style={{ minHeight: "100vh", paddingTop: "100px", padding: "0 16px" }}>
      <div style={{ maxWidth: "768px", margin: "0 auto" }}>
        <button
          onClick={onBack}
          style={{
            marginBottom: "24px",
            color: "#a855f7",
            border: "none",
            background: "transparent",
            cursor: "pointer",
          }}
        >
          ← Back
        </button>

        <h1
          style={{
            fontSize: "36px",
            fontWeight: 600,
            color: "white",
            marginBottom: "24px",
            textAlign: "center",
          }}
        >
          {blog.title}
        </h1>

        {blog.images?.length > 0 && (
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              flexWrap: "wrap",
              gap: "16px",
              marginBottom: "24px",
            }}
          >
            {blog.images.map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt=""
                style={{
                  maxWidth: "300px",
                  width: "100%",
                  borderRadius: "12px",
                  margin: "8px",
                }}
              />
            ))}
          </div>
        )}

        <div
          style={{ color: "#d1d5db", lineHeight: 1.8, marginBottom: "24px" }}
        >
          {blog.content.split("\n\n").map((para, idx) => (
            <p key={idx} style={{ marginBottom: "16px" }}>
              {para}
            </p>
          ))}
        </div>
      </div>
    </div>
  );
}
