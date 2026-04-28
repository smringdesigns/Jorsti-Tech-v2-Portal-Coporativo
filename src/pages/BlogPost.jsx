import { useParams, Link } from "react-router-dom";
import posts from "../data/posts";
import "@/styles/blogPost.css";

export default function BlogPost() {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return <h2>Post no encontrado</h2>;
  }

  // Separar automáticamente las fuentes del contenido (si existen)
  const [mainContent, sources] = post.content.split("Fuentes:");
  const sourceList = sources ? sources.split("\n").filter((line) => line.trim()) : [];

  return (
    <article className="blog-post">
      <Link to="/blog" className="blog-back">← Volver al Blog</Link>
      <h1>{post.title}</h1>
      <small>{post.date}</small>

      <div className="blog-content">
        {mainContent.split("\n").map((para, i) => para.trim() && <p key={i}>{para}</p>)}
      </div>

      {/* Lista de fuentes si existen */}
      {sourceList.length > 0 && (
        <div className="blog-sources">
          <h3>Fuentes consultadas</h3>
          <ul>
            {sourceList.map((src, index) => (
              <li key={index}>
                {src.startsWith("- ")
                  ? <a href="#link" target="_blank" rel="noopener noreferrer">{src.replace("- ", "")}</a>
                  : src}
              </li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}