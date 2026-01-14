import React from "react";
import "./RecipeList.css";
import RecipeCard from "./RecipeCard";

export default function RecipeList({ recipes, onSelectRecipe }) {
  if (recipes.length === 0) {
    return (
      <div className="recipe-list-empty">
        <h3>No Recipes Found</h3>
        <p>Try adjusting your search terms</p>
      </div>
    );
  }

  return (
    <div className="recipe-list">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} onClick={onSelectRecipe} />
      ))}
    </div>
  );
}
