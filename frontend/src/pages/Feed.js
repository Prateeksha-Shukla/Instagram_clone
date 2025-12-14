import React from "react";
import { useNavigate } from "react-router-dom";
import "./Feed.css";

const Feed = ({ posts, setPosts }) => {
  const navigate = useNavigate();

  const handleLike = (id) => {
    const updatedPosts = posts.map((post) =>
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    );
    setPosts(updatedPosts);
  };

  const handleAddComment = (id, commentText, setCommentText) => {
    if (!commentText[id]) return;
    const updatedPosts = posts.map((post) =>
      post.id === id
        ? { ...post, comments: [...post.comments, commentText[id]] }
        : post
    );
    setPosts(updatedPosts);
    setCommentText({ ...commentText, [id]: "" });
  };

  return (
    <div className="feed-container">
      <h2 className="feed-logo">Instagram</h2>

      {/* Create Post Button */}
      <div className="create-post-btn-wrapper">
        <button
          className="create-post-btn"
          onClick={() => navigate("/create")}
        >
          + Create Post
        </button>
      </div>

      {posts.map((post) => (
        <PostCard key={post.id} post={post} handleLike={handleLike} handleAddComment={handleAddComment} />
      ))}
    </div>
  );
};

// PostCard component for cleaner structure
const PostCard = ({ post, handleLike, handleAddComment }) => {
  const [commentText, setCommentText] = React.useState("");

  return (
    <div className="post">
      <div className="post-header">
        <img src={post.profileImg} alt="profile" className="profile-img" />
        <h4>{post.username}</h4>
      </div>

      <div className="post-img-wrapper">
        <img src={post.postImg} alt="post" className="post-img" />
      </div>

      <div className="post-actions">
        <button onClick={() => handleLike(post.id)}>❤️ Like ({post.likes})</button>
      </div>

      <div className="post-content">
        <p>
          <strong>{post.username}</strong> {post.content}
        </p>
      </div>

      <div className="post-comments">
        {post.comments.map((comment, index) => (
          <p key={index}>
            <strong>user</strong> {comment}
          </p>
        ))}

        <div className="comment-input">
          <input
            type="text"
            placeholder="Add a comment..."
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
          />
          <button onClick={() => handleAddComment(post.id, { [post.id]: commentText }, setCommentText)}>Post</button>
        </div>
      </div>
    </div>
  );
};

export default Feed;
