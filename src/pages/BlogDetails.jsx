import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useAtom } from "jotai";
import { bookmarksAtom } from "../atoms/bookmarkAtoms";

function BlogDetails() {
  const { id } = useParams();

  const navigate = useNavigate();

  const [bookmarks, setBookmarks] =
    useAtom(bookmarksAtom);

  const [post, setPost] = useState(null);

  const [comments, setComments] = useState([]);

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`https://dummyjson.com/posts/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch");
        }

        return res.json();
      })
      .then((data) => {
        setPost(data);
      })
      .catch((err) => setError(err.message));

    fetch(`https://dummyjson.com/comments/post/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setComments(data.comments);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  function handleBookmark() {
    const exists = bookmarks.find(
      (item) => item.id === post.id
    );

    if (exists) {
      setBookmarks(
        bookmarks.filter(
          (item) => item.id !== post.id
        )
      );
    } else {
      setBookmarks([...bookmarks, post]);
    }
  }

  if (loading) {
    return (
      <h1 className="text-center text-2xl">
        Loading...
      </h1>
    );
  }

  if (error) {
    return (
      <h1 className="text-red-500 text-center">
        {error}
      </h1>
    );
  }

  const saved = bookmarks.find(
    (item) => item.id === post.id
  );

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={() => navigate("/")}
        className="bg-gray-700 text-white px-5 py-2 rounded mb-6"
      >
        Back
      </button>

      <div className="bg-white shadow rounded-lg p-6">
        <h1 className="text-3xl font-bold">
          {post.title}
        </h1>

        <p className="mt-5 text-gray-700">
          {post.body}
        </p>

        <div className="flex flex-wrap gap-2 mt-6">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="bg-blue-100 px-3 py-1 rounded-full"
            >
              #{tag}
            </span>
          ))}
        </div>

        <button
          onClick={handleBookmark}
          className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
        >
          {saved
            ? "Remove Bookmark"
            : "Bookmark"}
        </button>
      </div>

      <h2 className="text-2xl font-bold mt-10 mb-5">
        Comments
      </h2>

      <div className="space-y-4">
        {comments.map((comment) => (
          <div
            key={comment.id}
            className="bg-white p-4 rounded shadow"
          >
            <h3 className="font-bold">
              {comment.user.username}
            </h3>

            <p className="mt-2">
              {comment.body}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BlogDetails;