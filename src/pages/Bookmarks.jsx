import { Link } from "react-router-dom";
import { useAtom } from "jotai";
import { bookmarksAtom } from "../atoms/bookmarkAtoms";

function Bookmarks() {
  const [bookmarks] = useAtom(bookmarksAtom);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">
        Bookmarks
      </h1>

      {bookmarks.length === 0 ? (
        <h2 className="text-xl text-gray-500">
          No bookmarks yet.
        </h2>
      ) : (
        <div className="space-y-5">
          {bookmarks.map((post) => (
            <div
              key={post.id}
              className="bg-white shadow rounded p-5"
            >
              <Link
                to={`/blog/${post.id}`}
                className="text-xl font-bold text-blue-600 hover:underline"
              >
                {post.title}
              </Link>

              <p className="mt-3 text-gray-600">
                {post.body.slice(0, 120)}...
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Bookmarks;