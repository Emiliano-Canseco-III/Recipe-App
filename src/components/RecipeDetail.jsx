import React from "react";
import "./RecipeDetail.css";

export default function RecipeDetail({ recipe, onBack }) {
  if (!recipe) {
    return <div className="recipe-detail-error">Recipe not found</div>;
  }

  return (
    <div className="recipe-detail">
      <div className="recipe-detail-header">
        <img
          src={recipe.image}
          alt={recipe.title}
          className="recipe-detail-image"
        />
        <div className="recipe-detail-overlay">
          <h1 className="recipe-detail-title">{recipe.title}</h1>
          <div className="recipe-detail-meta">
            <div className="recipe-detail-meta-item">📂 {recipe.category}</div>
            <div className="recipe-detail-meta-item">
              ⚡ {recipe.difficulty}
            </div>
            <div className="recipe-detail-meta-item">⏱️ {recipe.cookTime}</div>
            <div className="recipe-detail-meta-item">
              🍽️ {recipe.servings} servings
            </div>
          </div>
        </div>
        <button className="recipe-detail-back" onClick={onBack}>
          ← Back
        </button>
      </div>

      <div className="recipe-detail-body">
        <div className="recipe-detail-ingredients">
          <h2 className="recipe-detail-section-title">Ingredients</h2>
          <ul>
            {recipe.ingredients.map((ingredient, index) => (
              <li key={index}>{ingredient}</li>
            ))}
          </ul>
        </div>

        <div className="recipe-detail-instructions">
          <h2 className="recipe-detail-section-title">Instructions</h2>
          <ol>
            {recipe.instructions.map((instruction, index) => (
              <li key={index}>{instruction}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
