import React, { useEffect, useState } from 'react';

function Posts() {
  const [posts, setPosts] = useState([]);
  const [filteredPosts, setFilteredPosts] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Empty dependency array: fetch data when component mounts
  // Cleanup function: abort request when component unmounts
  useEffect(() => {
    const controller = new AbortController();

    fetch('https://jsonplaceholder.typicode.com/posts', {
      signal: controller.signal
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Unable to fetch posts');
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((error) => {
        if (error.name !== 'AbortError') {
          setError(error.message);
          setLoading(false);
        }
      });

    return () => {
      controller.abort();
    };
  }, []);

  // Dependency array: runs when search or posts changes
  useEffect(() => {
    const results = posts.filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );

    setFilteredPosts(results);
  }, [search, posts]);

  // Specific dependency: runs when the number of results changes
  useEffect(() => {
    document.title = `DevFeed (${filteredPosts.length})`;
  }, [filteredPosts.length]);

  if (loading) {
    return <h2 className="message">Loading posts...</h2>;
  }

  if (error) {
    return <h2 className="message">{error}</h2>;
  }

  return (
    <section className="posts-section">
      <div className="section-heading">
        <div>
          <h2>Latest Posts</h2>
          <p>Explore posts from the API</p>
        </div>

        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="posts-grid">
        {filteredPosts.map((post) => (
          <div className="post-card" key={post.id}>
            <span>Post #{post.id}</span>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
          </div>
        ))}
      </div>

      {filteredPosts.length === 0 && (
        <p className="message">No posts found.</p>
      )}
    </section>
  );
}

export default Posts;