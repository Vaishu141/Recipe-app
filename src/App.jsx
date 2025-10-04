import React, { useEffect, useState } from "react";
import axios from "axios";
import RecipeCard from "./components/RecipeCard";
import RecipeDetails from "./components/RecipeDetails";
import SearchBar from "./components/SearchBar";
import Filters from "./components/Filters";

const API_BASE = "https://www.themealdb.com/api/json/v1/1";

export default function App() {
  const [meals, setMeals] = useState([]);
  const [query, setQuery] = useState("");
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [selectedMealId, setSelectedMealId] = useState(null);
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("favMeals") || "[]");
    } catch {
      return [];
    }
  });

  useEffect(() => {
    fetchCategories();
    searchMeals("");
  }, []);

  useEffect(() => {
    localStorage.setItem("favMeals", JSON.stringify(favorites));
  }, [favorites]);

  async function fetchCategories() {
    try {
      const res = await axios.get(`${API_BASE}/list.php?c=list`);
      setCategories(res.data.meals?.map((m) => m.strCategory) || []);
    } catch (e) {
      console.error(e);
    }
  }

  async function searchMeals(q) {
    try {
      const res = await axios.get(`${API_BASE}/search.php?s=${q}`);
      let list = res.data.meals || [];
      if (selectedCategory) {
        list = list.filter((m) => m.strCategory === selectedCategory);
      }
      setMeals(list);
    } catch (e) {
      console.error(e);
      setMeals([]);
    }
  }

  useEffect(() => {
    const t = setTimeout(() => searchMeals(query), 350);
    return () => clearTimeout(t);
  }, [query, selectedCategory]);

  function toggleFavorite(id) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <div className="container">
      <h1 className="text-3xl font-semibold mb-4 text-center">Spice Route</h1>
      <div className="grid md:grid-cols-3 gap-4">
        <div className="md:col-span-2">
          <div className="mb-4">
            <SearchBar query={query} setQuery={setQuery} />
            <Filters
              categories={categories}
              selected={selectedCategory}
              setSelected={setSelectedCategory}
            />
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            {meals.length === 0 ? (
              <div className="card">No recipes found.</div>
            ) : (
              meals.map((meal) => (
                <RecipeCard
                  key={meal.idMeal}
                  meal={meal}
                  onOpen={() => setSelectedMealId(meal.idMeal)}
                  favs={favorites}
                  toggleFav={toggleFavorite}
                />
              ))
            )}
          </div>
        </div>
        <div>
          <div className="card">
            <h2 className="font-semibold mb-2">Favorites</h2>
            {favorites.length === 0 ? (
              <div>No favorites yet.</div>
            ) : (
              <ul>
                {favorites.map((id) => (
                  <li key={id}>
                    <button
                      className="underline"
                      onClick={() => setSelectedMealId(id)}
                    >
                      Open {id}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="mt-4 card">
            <h2 className="font-semibold mb-2">About</h2>
            <p className="text-semibold">
              Website: www.spiceroute.com <br />
              Email: spiceroute123@gmail.com <br />
              Phone: +91-9362698932 <br />
              Address: 123 Spice Route, Spice City, Spice State, 12345 <br />
              Click a recipe to view details and add your favorites.
            </p>
          </div>
        </div>
      </div>

      {selectedMealId && (
        <RecipeDetails
          id={selectedMealId}
          onClose={() => setSelectedMealId(null)}
          toggleFav={toggleFavorite}
          favs={favorites}
        />
      )}
    </div>
  );
}
