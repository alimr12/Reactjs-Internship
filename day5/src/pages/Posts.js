
import React, { useState, useEffect, useMemo, useRef } from "react";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [fetchCount, setFetchCount] = useState(0);

  const searchInput = useRef(null);

  useEffect(() => {
    if (fetchCount === 0) return;

    const getPosts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/posts");

        if (!response.ok) {
          throw new Error("Unable to fetch posts");
        }

        const data = await response.json();
        setPosts(data.posts);
      } catch (err) {
        console.log("Fetch Error:", err);
        setError("Failed to fetch posts. Please check your connection.");
      } finally {
        setLoading(false);
      }
    };

    getPosts();
  }, [fetchCount]);

  const filteredPosts = useMemo(() => {
    return posts.filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [posts, search]);

  return (
    <div>
      <div className="mb-6 rounded-xl bg-white p-6 shadow">
        <h2 className="text-2xl font-bold text-gray-800">All Posts</h2>

        <p className="mt-2 text-gray-500">
          Click the button to fetch posts from API.
        </p>

        <button
          onClick={() => setFetchCount((prev) => prev + 1)}
          disabled={loading}
          className="mt-4 rounded-lg bg-primary px-5 py-3 text-white hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Loading..." : "Fetch Posts"}
        </button>

        <button
          onClick={() => {
            if (searchInput.current) {
              searchInput.current.focus();
            }
          }}
          className="ml-3 rounded-lg bg-green-600 px-5 py-3 text-white"
        >
          Focus Search
        </button>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-100 p-4 text-red-700">
          {error}
        </p>
      )}

      {posts.length > 0 && (
        <>
          <div className="mb-4 grid grid-cols-1 gap-4 ssm:grid-cols-2">
            <div className="rounded-lg bg-white p-5 shadow">
              <p className="text-gray-500">Total Posts</p>
              <h3 className="mt-2 text-3xl font-bold text-primary">
                {posts.length}
              </h3>
            </div>

            <div className="rounded-lg bg-white p-5 shadow">
              <p className="text-gray-500">Filtered Posts</p>
              <h3 className="mt-2 text-3xl font-bold text-zain">
                {filteredPosts.length}
              </h3>
            </div>
          </div>

          <input
            ref={searchInput}
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts by title..."
            className="mb-4 w-full rounded-lg border bg-white p-3 outline-none focus:border-primary"
          />

          <div className="overflow-x-auto rounded-xl bg-white shadow">
            <table className="w-full min-w-[600px] text-left">
              <thead className="bg-primary text-white">
                <tr>
                  <th className="p-4">ID</th>
                  <th className="p-4">User ID</th>
                  <th className="p-4">Title</th>
                  <th className="p-4">Description</th>
                </tr>
              </thead>

              <tbody>
                {filteredPosts.map((post) => (
                  <tr key={post.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">{post.id}</td>
                    <td className="p-4">{post.userId}</td>
                    <td className="p-4 font-semibold">{post.title}</td>
                    <td className="p-4 text-gray-500">{post.body}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredPosts.length === 0 && (
            <p className="mt-4 rounded-lg bg-white p-5 text-center text-gray-500">
              No posts found.
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default Posts;
