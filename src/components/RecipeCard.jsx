import React from 'react'

export default function RecipeCard({meal, onOpen, favs, toggleFav}){
  const isFav = favs.includes(meal.idMeal)
  return (
    <div className="card flex flex-col">
      <img src={meal.strMealThumb} alt={meal.strMeal} className="w-full h-40 object-cover rounded mb-2" />
      <div className="flex-1">
        <h3 className="font-semibold">{meal.strMeal}</h3>
        <p className="text-sm text-gray-600">{meal.strCategory}</p>
      </div>
      <div className="mt-2 flex gap-2">
        <button onClick={onOpen} className="flex-1 py-1 rounded border">View</button>
        <button onClick={()=>toggleFav(meal.idMeal)} className="py-1 px-3 rounded border">{isFav ? 'Unfav' : 'Fav'}</button>
      </div>
    </div>
  )
}
