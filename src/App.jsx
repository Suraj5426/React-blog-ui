
import { useState } from "react";
import posts from "./data/posts.json";
import "./App.css";

function Header() {
  return (
    <header className="header">
      <h1>My React Blog</h1>
      <p>Explore articles about technology and programming</p>
    </header>
  );
}

function PostCard({ post }) {
  return (
    <article className="post-card">
      <span className="category">{post.category}</span>
      <h2>{post.title}</h2>
      <p>{post.description}</p>
      <small>Written by {post.author}</small>
    </article>
  );
}

function App() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    "Technology",
    "Web Development",
    "Programming"
  ];

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      category === "All" || post.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app">
      <Header />

      <main className="container">
        <h2>Latest Blog Posts</h2>

        <div className="controls">
          <input
            className="search-box"
            type="text"
            placeholder="Search blog posts..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />

          <select
            className="filter-box"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        <p className="result-count">
          Showing {filteredPosts.length} blog posts
        </p>

        <div className="post-grid">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))
          ) : (
            <p>No blog posts found.</p>
          )}
        </div>
      </main>

      <footer className="footer">
        <p>© 2026 My React Blog. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
