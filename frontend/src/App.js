import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Feed from "./pages/Feed";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CreatePost from "./pages/CreatePost";

function App() {
  const [posts, setPosts] = useState([
    {
      id: 1,
      username: "john_doe",
      profileImg: "https://randomuser.me/api/portraits/men/10.jpg",
      postImg: "https://images.unsplash.com/photo-1551963831-b3b1ca40c98e?fit=crop&w=600&q=80",
      content: "Hello Instagram 🚀",
      likes: 0,
      comments: [],
    },
  ]);

  const addNewPost = (newPost) => {
    setPosts([newPost, ...posts]);
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/feed"
          element={<Feed posts={posts} setPosts={setPosts} />}
        />
        <Route path="/create" element={<CreatePost addNewPost={addNewPost} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
