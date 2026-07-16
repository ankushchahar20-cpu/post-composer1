import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [image, setImage] = useState(null);
  const [posts, setPosts] = useState([]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handlePost = () => {
    if (!text.trim() && !image) return;

    const newPost = {
      id: Date.now(),
      text,
      image,
    };

    setPosts([newPost, ...posts]);

    setText("");
    setImage(null);

    // File input clear
    document.getElementById("imageInput").value = "";
  };

  return (
    <div className="container">
      <h1>Post Composer</h1>

      <textarea
        placeholder="What's on your mind?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br />

      <input
        id="imageInput"
        type="file"
        accept="image/*"
        onChange={handleImageChange}
      />

      <br />

      {image && (
        <img
          src={image}
          alt="Preview"
          className="preview"
        />
      )}

      <br />

      <button onClick={handlePost}>Post</button>

      <h2>Your Posts</h2>

      {posts.map((post) => (
        <div key={post.id} className="post-card">
          <p>{post.text}</p>

          {post.image && (
            <img
              src={post.image}
              alt="Post"
              className="post-image"
            />
          )}
        </div>
      ))}
    </div>
  );
}

export default App;