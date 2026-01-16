import { useState, useRef } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const categories = [
  "Breakfast",
  "Lunch",
  "Dinner",
  "Dessert",
  "Snack",
  "Drink",
];
  const [ingredientName, setIngredientName] = useState("");
  const [ingredientAmount, setIngredientAmount] = useState("");
  const [ingredients, setIngredients] = useState([]);

  const addIngredient = () => {
    if (!ingredientName || !ingredientAmount) return;

    setIngredients([
      ...ingredients,
      { name: ingredientName, amount: ingredientAmount },
    ]);

    setIngredientName("");
    setIngredientAmount("");
  };

  const amountInputRef = useRef(null);
  
  const [tagText, setTagText] = useState("");
  const [tags, setTags] = useState([]);

  const addTag = () => {
  const cleaned = tagText.trim();
  if (!cleaned) return;

  // prevent duplicates (case-insensitive)
  const exists = tags.some((t) => t.toLowerCase() === cleaned.toLowerCase());
  if (exists) {
    setTagText("");
    return;
  }

  setTags([...tags, cleaned]);
  setTagText("");
};

const removeTag = (tagToRemove) => {
  setTags(tags.filter((t) => t !== tagToRemove));
};

  const addRecipe = () => {
    if (!name) return;

    setRecipes([
      ...recipes,
      {
  id: Date.now(),
  name,
  category,
  ingredients,
  tags,
  isFavorite: false,
},
    ]);

    setName("");
    setCategory("");
    setIngredients([]);
    setTags([]);
    setTagText("");

  };

  const toggleFavorite = (id) => {
  setRecipes(
    recipes.map((r) =>
      r.id === id ? { ...r, isFavorite: !r.isFavorite } : r
    )
  );
};

return (
  <div className="container">
    <div className="header">
      <h1 style={{ margin: 0 }}>My Recipe Tracker</h1>

    </div>

      <div className="grid">
      {/* LEFT: Add Recipe */}
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Add Recipe</h2>

        {/* Recipe Name */}
        <div className="field">
          <div className="label">Recipe Name</div>
          <input
            placeholder="e.g. Chocolate Chip Cookies"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={{ height: 12 }} />

        {/* Category */}
        <div className="field">
          <div className="label">Category</div>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className="divider" />

        {/* Ingredients */}
        <h3 style={{ margin: "0 0 10px 0" }}>Ingredients</h3>

        <div className="row">
          <div className="field" style={{ flex: 1, minWidth: 220 }}>
            <div className="label">Ingredient</div>
            <input
              placeholder="e.g. Flour"
              value={ingredientName}
              onChange={(e) => setIngredientName(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") amountInputRef.current.focus();
              }}
            />
          </div>

          <div className="field" style={{ flex: 1, minWidth: 220 }}>
            <div className="label">Amount</div>
            <input
              placeholder="e.g. 2 cups"
              value={ingredientAmount}
              ref={amountInputRef}
              onChange={(e) => setIngredientAmount(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addIngredient();
              }}
            />
          </div>

          <div className="field" style={{ width: "auto" }}>
            <div className="label">&nbsp;</div>
            <button onClick={addIngredient}>Add</button>
          </div>
        </div>

        {ingredients.length > 0 && (
          <div style={{ marginTop: 10 }}>
            {ingredients.map((ing, index) => (
              <div key={index} className="row" style={{ justifyContent: "space-between" }}>
                <div className="muted">
                  {ing.amount} {ing.name}
                </div>
                <button
                  onClick={() => setIngredients(ingredients.filter((_, i) => i !== index))}
                  title="Remove ingredient"
                >
                  ❌
                </button>
              </div>
            ))}
          </div>
        )}

        <div className="divider" />

        {/* Tags */}
        <h3 style={{ margin: "0 0 10px 0" }}>Tags</h3>

        <div className="row">
          <div className="field" style={{ flex: 1, minWidth: 260 }}>
            <div className="label">Add a tag</div>
            <input
              placeholder="e.g. quick, keto, kid-friendly"
              value={tagText}
              onChange={(e) => setTagText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") addTag();
              }}
            />
          </div>

          <div className="field" style={{ width: "auto" }}>
            <div className="label">&nbsp;</div>
            <button onClick={addTag}>Add Tag</button>
          </div>
        </div>

        {tags.length > 0 && (
          <div style={{ marginTop: 10 }}>
              {tags.filter(Boolean).map((tag) => (
  <span key={tag} className="badge">
    {tag}
    <button onClick={() => removeTag(tag)}>✕</button>
  </span>
))}
          </div>
        )}

        <div className="divider" />

        <button className="primary" onClick={addRecipe} style={{ width: "100%" }}>
          Save Recipe
        </button>
      </div>

      {/* RIGHT: Recipes */}
      <div className="card">
        <h2 style={{ marginTop: 0 }}>Recipes</h2>
        {recipes.length === 0 && <p className="muted">No recipes yet.</p>}

        {recipes.map((recipe) => (
          <div key={recipe.id} style={{ padding: "12px 0" }}>
            <div className="row" style={{ justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontWeight: 800 }}>
                {recipe.isFavorite ? "⭐ " : ""}
                {recipe.name}{" "}
                <span className="muted" style={{ fontWeight: 600 }}>
                  {recipe.category ? `(${recipe.category})` : ""}
                </span>
              </div>

              <button onClick={() => toggleFavorite(recipe.id)}>
                {recipe.isFavorite ? "Unfavorite" : "Favorite"}
              </button>
            </div>

            <div style={{ marginTop: 10 }}>
              <div className="label">Ingredients</div>
              <ul style={{ marginTop: 6 }}>
                {recipe.ingredients.map((ing, idx) => (
                  <li key={idx}>
                    {ing.amount} {ing.name}
                  </li>
                ))}
              </ul>
            </div>

            {recipe.tags && recipe.tags.length > 0 && (
              <div style={{ marginTop: 10 }}>
                <div className="label">Tags</div>
                <div style={{ marginTop: 6 }}>
                  {recipe.tags.filter(Boolean).map((tag) => (
  <span key={tag} className="badge">
    {tag}
    <button onClick={() => removeTag(tag)}>✕</button>
  </span>
))}
                </div>
              </div>
            )}

            <div className="divider" />
          </div>
        ))}
      </div>
    </div>
  </div>
);
}



export default App;
