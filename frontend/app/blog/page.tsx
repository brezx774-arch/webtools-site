import { getPosts } from "@/lib/blog";

export default function BlogPage() {
  const posts = getPosts() as any[];

  return (
    <div>
      <h1>Blog</h1>
      {posts.length === 0 ? (
        <p>No posts yet.</p>
      ) : (
        posts.map((post) => (
          <article key={post.id} style={{ marginBottom: 24 }}>
            <h2>{post.title}</h2>
            <p>{post.excerpt}</p>
          </article>
        ))
      )}
    </div>
  );
}