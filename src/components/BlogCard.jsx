import { useNavigate } from "react-router-dom";

function BlogCard({ post }) {
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg overflow-hidden">

      <img
        src={`https://picsum.photos/400/220?random=${post.id}`}
        alt={post.title}
        className="w-full h-52 object-cover"
      />

      <div className="p-5">

        <h2 className="text-xl font-bold mb-4">
          {post.title}
        </h2>

        <div className="flex flex-wrap gap-2 mb-5">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="flex justify-between items-center">

          <button
            onClick={() => navigate(`/blog/${post.id}`)}
            className="text-blue-600 font-semibold hover:underline"
          >
            See More →
          </button>

          <button
            className="text-red-500 font-semibold"
          >
            Bookmark
          </button>

        </div>

      </div>

    </div>
  );
}

export default BlogCard;