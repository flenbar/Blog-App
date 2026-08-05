import SearchBar from "../components/SearchBar";

function Home() {
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-4xl font-bold text-center text-gray-800">
        Welcome to Blog App
      </h1>

      <p className="text-center text-gray-600 mt-3">
        Read, Create and Save Your Favorite Blogs
      </p>

      <div className="flex justify-center mt-8">
        <SearchBar />
      </div>
    </div>
  );
}

export default Home;