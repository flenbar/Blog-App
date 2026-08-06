import { useNavigate } from "react-router-dom";
import BlogForm from "../components/BlogForm";

function CreatePost() {
  const navigate = useNavigate();

  function addPost(post) {
    const oldPosts =
      JSON.parse(localStorage.getItem("myPosts")) || [];

    oldPosts.unshift(post);

    localStorage.setItem(
      "myPosts",
      JSON.stringify(oldPosts)
    );

    navigate("/");
  }

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">
        Create New Post
      </h1>

      <BlogForm onSubmit={addPost} />
    </div>
  );
}

export default CreatePost;