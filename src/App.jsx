import { useState } from "react";

function App() {
  const [text, setText] = useState("");

  return (
    <div>
      <h1>Post Composer</h1>

      <textarea
        placeholder="What's on your mind?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <br />
      <br />

      <button>Post</button>

      <h3>Your Post:</h3>

      <p>{text}</p>
    </div>
  );
}

export default App;