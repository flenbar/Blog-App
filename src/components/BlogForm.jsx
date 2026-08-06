import { useState } from "react";

function BlogForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (title.trim() === "") {
      setError("Title cannot be empty");
      return;
    }

    onSubmit({
      id: Date.now(),
      title,
      body,
      tags: ["my-post"],
    });

    setTitle("");
    setBody("");
    setError("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-6 rounded-lg shadow space-y-4"
    >
      <div>
        <label className="block mb-2 font-semibold">
          Title
        </label>

        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded p-2"
        />
      </div>

      <div>
        <label className="block mb-2 font-semibold">
          Content
        </label>

        <textarea
          rows="7"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="w-full border rounded p-2"
        />
      </div>

      {error && (
        <p className="text-red-500">{error}</p>
      )}

      <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
        Create Post
      </button>
    </form>
  );
}

export default BlogForm;