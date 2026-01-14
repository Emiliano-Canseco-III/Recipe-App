import React, { useState } from "react";
import "./RecipeCard.css";

export default function RecipeCard({ recipe, onClick }) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  return (
    <div className="recipe-card">
      <div className="recipe-card-image-wrapper">
        {!imageLoaded && <div className="image-loading">Loading...</div>}
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-card-image"
          onLoad={handleImageLoad}
          onError={handleImageError}
          style={{ display: imageError ? "none" : "block" }}
        />
        {imageError && (
          <div className="recipe-card-image recipe-card-image-fallback">📸</div>
        )}
      </div>
      <div className="recipe-card-content">
        <h3 className="recipe-card-title">{recipe.title}</h3>
        <p className="recipe-card-category">{recipe.category}</p>
        <div className="recipe-card-meta">
          <span className="difficulty">{recipe.difficulty}</span>
          <span className="cook-time">{recipe.cookTime}</span>
        </div>
        <p className="recipe-card-description">{recipe.description}</p>
        <button
          className="recipe-card-button"
          onClick={() => onClick(recipe.id)}
        >
          View Recipe
        </button>
      </div>
    </div>
  );
}
