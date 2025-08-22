import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import useBlogPosts from "../hooks/useBlogPosts";

function ViewPostPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedPost, setSelectedPost] = useState(null);
  const [isLoadingSelected, setIsLoadingSelected] = useState(true);
  const [isErrorSelected, setIsErrorSelected] = useState(false);

  const { posts, isLoading, isError } = useBlogPosts();

  useEffect(() => {
    const fetchSelectedPost = async () => {
      try {
        const response = await axios.get(`http://localhost:4000/posts/${id}`);
        setSelectedPost(response.data);
      } catch (error) {
        console.error("Error fetching selected post:", error);
        setIsErrorSelected(true);
      } finally {
        setIsLoadingSelected(false);
      }
    };

    fetchSelectedPost();
  }, [id]);

  return (
    <div className="view-post-page">
      <h1>View Post Page</h1>

      {isLoadingSelected ? (
        <p>Loading selected post...</p>
      ) : isErrorSelected ? (
        <p>Failed to load selected post.</p>
      ) : (
        <div className="selected-post">
          <h2>{selectedPost.title}</h2>
          <p>{selectedPost.content}</p>
        </div>
      )}

      <h2>All Posts</h2>
      {isLoading ? (
        <p>Loading all posts...</p>
      ) : isError ? (
        <p>Failed to load posts.</p>
      ) : (
        <div className="board">
          {Array.isArray(posts) && posts.map((post) => (
            <div key={post.id} className="post">
              <h3>{post.title}</h3>
              <div className="post-actions">
                <button onClick={() => navigate(`/post/view/${post.id}`)}>View post</button>
                <button onClick={() => navigate(`/post/edit/${post.id}`)}>Edit post</button>
              </div>
            </div>
          ))}
        </div>
      )}

      <button className="back-button" onClick={() => navigate("/")}>Back to Home</button>
    </div>
  );
}

export default ViewPostPage;