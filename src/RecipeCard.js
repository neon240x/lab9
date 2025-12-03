import React from "react";
import { Link } from "react-router-dom";
import "./RecipeCard.css";

function RecipeCard({ recipe }) {
  return (
    <div className="recipe-card">
      <div className="recipe-card-image-wrapper">
        <img src={recipe.image} alt={recipe.title} className="recipe-image" />
      </div>
      <div className="recipe-card-body">
        <Link to={`/recipe/${recipe.id}`} className="recipe-title">
          {recipe.title}
        </Link>
      </div>
    </div>
  );
}

export default RecipeCard;
