import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./CreatePost.css";

const CreatePost = ({ addNewPost }) => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [profileImg, setProfileImg] = useState(null);
  const [postImg, setPostImg] = useState(null);
  const [caption, setCaption] = useState("");

  const handleProfileImgChange = (e) => {
    if (e.target.files[0]) {
      setProfileImg(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handlePostImgChange = (e) => {
    if (e.target.files[0]) {
      setPostImg(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username || !profileImg || !postImg || !caption) {
      alert("Please fill all fields and select images");
      return;
    }

    const newPost = {
      id: Date.now(),
      username,
      profileImg,
      postImg,
      content: caption,
      likes: 0,
      comments: [],
    };

    addNewPost(newPost);
    navigate("/feed");
  };

  return (
    <div className="createpost-container">
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit} className="createpost-form">
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label>
          Profile Image:
          <input type="file" accept="image/*" onChange={handleProfileImgChange} />
        </label>
        {profileImg && <img src={profileImg} alt="Profile Preview" className="preview-img" />}

        <label>
          Post Image:
          <input type="file" accept="image/*" onChange={handlePostImgChange} />
        </label>
        {postImg && <img src={postImg} alt="Post Preview" className="preview-img" />}

        <textarea
          placeholder="Caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        ></textarea>

        <button type="submit">Post</button>
      </form>
    </div>
  );
};

export default CreatePost;
