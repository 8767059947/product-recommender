import { useState } from "react";
import { getRecommendedProducts } from "./services/aiService";
import { products } from "./products";
import { Loader2, Search } from "lucide-react";

function App() {
  const [userInput, setUserInput] = useState("");
  const [recommendedProducts, setRecommendedProducts] = useState(products);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async () => {
    setLoading(true);
    setError("");

    try {
      const results = await getRecommendedProducts(userInput);
      setRecommendedProducts(results);
    } catch (err) {
      setError(err.message);
      setRecommendedProducts(products);
    } finally {
      setLoading(false);
    }
  };

  return (
      <div className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 min-h-screen text-gray-100">
      <div className="max-w-6xl mx-auto p-4 sm:p-6 lg:p-10">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            AI Product Recommender 🚀
          </h1>
        </header>

        {/* Search bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mb-10">
          <input
            type="text"
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            placeholder="🔍 e.g., a gaming laptop under $1000"
            className="w-full p-3 sm:p-4 rounded-xl border border-gray-700 bg-gray-800 text-gray-200 shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none transition"
          />
          <button
            onClick={handleSearch}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-3 w-full sm:w-auto justify-center 
                       bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 
                       text-white font-semibold rounded-xl shadow-lg hover:opacity-90 
                       disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin h-5 w-5" /> Thinking...
              </>
            ) : (
              <>
                <Search className="h-5 w-5" /> Search
              </>
            )}
          </button>
        </div>

        {/* Error */}
        {error && <p className="text-center text-red-400 font-medium mb-6">{error}</p>}

        {/* Products grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {recommendedProducts.length > 0 ? (
            recommendedProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-gray-800 rounded-2xl border border-gray-700 shadow-md 
                           hover:shadow-xl hover:border-blue-500 transition-all overflow-hidden"
              >
                <div className="p-6">
                  <h3 className="text-lg font-bold text-gray-100 group-hover:text-blue-400 transition">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-400 capitalize">{product.category}</p>
                  <p className="text-2xl font-semibold text-blue-400 mt-3">${product.price}</p>
                </div>
              </div>
            ))
          ) : (
            <p className="col-span-full text-center text-gray-400 text-lg font-medium">
              ❌ No products match your criteria.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
