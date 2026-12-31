import { SAMPLE_URL, TRIAL_URL, track } from "@/lib/contact";
import { POSTS, formatDate, getPost, type Post } from "@/lib/blog";
import { SITE_URL } from "@/lib/seo";
import { NotFoundPage } from "@/pages/legal";

const AMBER = "#f59e0b";

function PostCard({ post }: { post: Post }) {
  return (
    <a
      href={`/blog/${post.slug}`}
      className="blog-card"
      style={{
        display: "block",
        background: "#0a0a0a",
        border: "1px solid rgba(255,255,255,0.07)",
        borderRadius: 16,
        padding: 24,
        textDecoration: "none",
      }}
    >
      <div style={{ color: "#6b7280", fontSize: 13, marginBottom: 10 }}>
        {formatDate(post.date)}
        {post.readTime ? ` · ${post.readTime}` : ""}
      </div>
      <h2 style={{ color: "#f3f4f6", fontSize: 21, fontWeight: 500, lineHeight: 1.35, marginBottom: 10 }}>{post.title}</h2>
      <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.6, margin: 0 }}>{post.description}</p>
      <div style={{ color: AMBER, fontSize: 14, marginTop: 16 }}>Read →</div>
    </a>
  );
}

export function BlogIndex() {
  return (
    <main id="content" tabIndex={-1} style={{ background: "#000", minHeight: "100vh", padding: "120px 24px 96px" }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <p style={{ color: AMBER, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 14 }}>Tonify blog</p>
        <h1 style={{ color: "#fff", fontSize: "clamp(32px,4.5vw,48px)", fontWeight: 700, letterSpacing: "-0.035em", marginBottom: 14 }}>
          Content playbooks for agencies
        </h1>
        <p style={{ color: "#9ca3af", fontSize: 17, lineHeight: 1.6, maxWidth: 620, marginBottom: 48 }}>
          How to get great material out of clients, keep every client sounding like themselves, and publish more without
          hiring more writers.
        </p>
        <div className="blog-grid">
          {POSTS.map((p) => (
            <PostCard key={p.slug} post={p} />
          ))}
        </div>
      </div>
    </main>
  );
}

export function BlogPostPage({ slug }: { slug: string }) {
  const post = getPost(slug);
  if (!post) return <NotFoundPage />;
  const related = POSTS.filter((p) => p.slug !== slug).slice(0, 2);
  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.updated,
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    author: { "@type": "Organization", name: "Tonify AI", url: `${SITE_URL}/` },
    publisher: { "@id": `${SITE_URL}/#org` },
    image: `${SITE_URL}/og-image.jpg`,
    keywords: post.keywords,
  };

  return (
    <main id="content" tabIndex={-1} style={{ background: "#000", minHeight: "100vh", padding: "112px 24px 96px" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <article style={{ maxWidth: 720, margin: "0 auto" }}>
        <a href="/blog" style={{ color: "#9ca3af", fontSize: 14, textDecoration: "none" }}>
          ← All articles
        </a>
        <h1
          style={{
            color: "#fff",
            fontSize: "clamp(30px,4.4vw,46px)",
            fontWeight: 700,
            letterSpacing: "-0.03em",
            lineHeight: 1.12,
            margin: "24px 0 16px",
          }}
        >
          {post.title}
        </h1>
        <div style={{ color: "#6b7280", fontSize: 14, marginBottom: 40 }}>
          Tonify AI team · {formatDate(post.date)}
          {post.readTime ? ` · ${post.readTime}` : ""}
        </div>

        <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />

        <aside
          style={{
            marginTop: 56,
            border: "1px solid rgba(245,158,11,0.3)",
            borderRadius: 16,
            padding: 28,
            background: "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(10,10,10,0.9) 60%)",
          }}
        >
          <p style={{ color: "#f3f4f6", fontSize: 19, fontWeight: 500, marginBottom: 8 }}>Want to see this done for one of your clients?</p>
          <p style={{ color: "#9ca3af", fontSize: 15, lineHeight: 1.6, marginBottom: 18 }}>
            Upload one client recording and get a LinkedIn post, a reel script and a newsletter in that client's voice. The
            trial is 14 days and 60 minutes, with no card. If you'd rather not sign up yet,{" "}
            <a href={SAMPLE_URL} {...track("whatsapp_click", `blog:${post.slug}`)} style={{ color: AMBER }}>
              ask us for a free sample
            </a>
            .
          </p>
          <a
            href={TRIAL_URL}
            {...track("trial_click", `blog:${post.slug}`)}
            className="btn-primary"
            style={{ display: "inline-block", background: AMBER, color: "#000", fontWeight: 600, fontSize: 15, padding: "12px 24px", borderRadius: 12, textDecoration: "none" }}
          >
            Start free trial
          </a>
        </aside>

        {related.length > 0 && (
          <div style={{ marginTop: 64 }}>
            <p style={{ color: AMBER, fontSize: 11, textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: 16 }}>Keep reading</p>
            <div style={{ display: "grid", gap: 16 }}>
              {related.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        )}
      </article>
    </main>
  );
}
