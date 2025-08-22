import { useNavigate } from "react-router-dom";
import useBlogPosts from "../hooks/useBlogPosts";

function HomePage() {
  const navigate = useNavigate();
  const { posts, isLoading, isError } = useBlogPosts();

  return (
    <div>
      <div className="app-wrapper">
        <h1 className="app-title">Posts</h1>
        <button onClick={() => navigate("/post/create")}>Create Post</button>
      </div>

      <div className="board">
        {isLoading && <h1>Loading…</h1>}
        {isError && <h1>Request failed</h1>}
        {Array.isArray(posts) && posts.length > 0 ? (
          posts.map((post) => (
            <div key={post.id} className="post">
              <h1>{post.title}</h1>
              <div className="post-actions">
                <button onClick={() => navigate(`/post/view/${post.id}`)}>View post</button>
                <button onClick={() => navigate(`/post/edit/${post.id}`)}>Edit post</button>
              </div>
              <button className="delete-button">x</button>
            </div>
          ))
        ) : (
          !isLoading && <p>No posts found.</p>
        )}
      </div>
    </div>
  );
}

export default HomePage;