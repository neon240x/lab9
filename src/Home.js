import React, { useState, useEffect } from "react";
import RecipeCard from "./RecipeCard";

const API_KEY = "af5a8a0733b94cd9862b21c1f7f751d1"; // مفتاحك

function Home() {
  const [query, setQuery] = useState("pasta");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchRecipes = async (searchTerm) => {
    try {
      setLoading(true);
      setError("");

      const res = await fetch(
        `https://api.spoonacular.com/recipes/complexSearch?apiKey=${API_KEY}&query=${encodeURIComponent(
          searchTerm
        )}&number=12`
      );

      if (!res.ok) {
        throw new Error("Failed to fetch recipes");
      }

      const data = await res.json();
      setRecipes(data.results || []);
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRecipes(query); // تشغيل بحث مبدئي
    // eslint-disable-next-line
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    fetchRecipes(query);
  };

  return (
    <div>
      <h2 className="page-title">Search Delicious Recipes</h2>

      <form className="search-form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Search for pasta, chicken, salad..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      {loading && <p className="info-text">Loading recipes...</p>}
      {error && <p className="error-text">{error}</p>}

      <div className="recipes-grid">
        {recipes.map((recipe) => (
          <RecipeCard key={recipe.id} recipe={recipe} />
        ))}

        {!loading && !error && recipes.length === 0 && (
          <p className="info-text">No recipes found. Try another keyword.</p>
        )}
      </div>
    </div>
  );
}

export default Home;
