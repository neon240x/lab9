import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_KEY = "af5a8a0733b94cd9862b21c1f7f751d1"; // نفس المفتاح

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError("");
        const res = await fetch(
          `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
        );

        if (!res.ok) {
          throw new Error("Failed to fetch recipe details");
        }

        const data = await res.json();
        setRecipe(data);
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [id]);

  if (loading) return <p className="info-text">Loading recipe...</p>;
  if (error) return <p className="error-text">{error}</p>;
  if (!recipe) return null;

  return (
    <div className="details-container">
      <Link to="/" className="back-link">
        &larr; Back to search
      </Link>

      <div className="details-header">
        <div>
          <h2 className="details-title">{recipe.title}</h2>
          {recipe.readyInMinutes && (
            <p className="details-meta">
              Ready in {recipe.readyInMinutes} minutes • Servings:{" "}
              {recipe.servings}
            </p>
          )}
        </div>
        {recipe.image && (
          <img
            src={recipe.image}
            alt={recipe.title}
            className="details-image"
          />
        )}
      </div>

      {recipe.summary && (
        <div
          className="details-summary"
          dangerouslySetInnerHTML={{ __html: recipe.summary }}
        />
      )}

      <h3>Ingredients</h3>
      <ul className="ingredients-list">
        {recipe.extendedIngredients &&
          recipe.extendedIngredients.map((ing) => (
            <li key={ing.id || ing.original}>{ing.original}</li>
          ))}
      </ul>

      <h3>Instructions</h3>
      {recipe.instructions ? (
        <div
          className="details-instructions"
          dangerouslySetInnerHTML={{ __html: recipe.instructions }}
        />
      ) : (
        <p>No instructions available.</p>
      )}
    </div>
  );
}

export default RecipeDetails;
