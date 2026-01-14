import React, { useState, useMemo } from "react";
import "./App.css";
import { recipes } from "./data/recipes";
import SearchBar from "./components/SearchBar";
import RecipeList from "./components/RecipeList";
import RecipeDetail from "./components/RecipeDetail";

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRecipeId, setSelectedRecipeId] = useState(null);

  // Filter recipes based on search term
  const filteredRecipes = useMemo(() => {
    if (!searchTerm.trim()) {
      return recipes;
    }

    const lowercaseSearch = searchTerm.toLowerCase();

    return recipes.filter((recipe) => {
      const titleMatch = recipe.title.toLowerCase().includes(lowercaseSearch);
      const categoryMatch = recipe.category
        .toLowerCase()
        .includes(lowercaseSearch);
      const ingredientMatch = recipe.ingredients.some((ingredient) =>
        ingredient.toLowerCase().includes(lowercaseSearch)
      );

      return titleMatch || categoryMatch || ingredientMatch;
    });
  }, [searchTerm]);

  // Find the selected recipe
  const selectedRecipe = recipes.find(
    (recipe) => recipe.id === selectedRecipeId
  );

  const handleSearch = (term) => {
    setSearchTerm(term);
  };

  const handleSelectRecipe = (recipeId) => {
    setSelectedRecipeId(recipeId);
  };

  const handleBack = () => {
    setSelectedRecipeId(null);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🍳 Recipe App</h1>
        <p>Discover delicious recipes for every occasion</p>
      </header>

      {selectedRecipeId ? (
        <RecipeDetail recipe={selectedRecipe} onBack={handleBack} />
      ) : (
        <main className="app-main">
          <SearchBar onSearch={handleSearch} />
          <div className="recipes-info">
            <p>{filteredRecipes.length} recipe(s) found</p>
          </div>
          <RecipeList
            recipes={filteredRecipes}
            onSelectRecipe={handleSelectRecipe}
          />
        </main>
      )}

      <footer className="app-footer">
        <p>&copy; 2026 Recipe App. All recipes are for educational purposes.</p>
      </footer>
    </div>
  );
}

export default App;
