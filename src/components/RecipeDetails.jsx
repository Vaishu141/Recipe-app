import React, {useEffect, useState} from 'react'
import axios from 'axios'
const API_BASE = 'https://www.themealdb.com/api/json/v1/1'

function getIngredients(meal){
  const items = []
  for(let i=1;i<=20;i++){
    const ing = meal['strIngredient'+i]
    const measure = meal['strMeasure'+i]
    if(ing && ing.trim()) items.push(`${measure||''} ${ing}`.trim())
  }
  return items
}

export default function RecipeDetails({id, onClose, toggleFav, favs}){
  const [meal, setMeal] = useState(null)
  useEffect(()=>{ if(!id) return; axios.get(`${API_BASE}/lookup.php?i=${id}`).then(r=>setMeal(r.data.meals?.[0]||null)).catch(()=>setMeal(null)) },[id])

  if(!meal) return (
    <div className="fixed inset-0 flex items-center justify-center p-4">
      <div className="w-full max-w-2xl card">
        <div>Loading...</div>
        <div className="mt-2"><button onClick={onClose} className="underline">Close</button></div>
      </div>
    </div>
  )

  const ingredients = getIngredients(meal)
  const isFav = favs.includes(meal.idMeal)

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded shadow p-4 overflow-auto max-h-[90vh]">
        <div className="flex justify-between items-start">
          <h2 className="text-xl font-semibold">{meal.strMeal}</h2>
          <div className="flex gap-2">
            <button onClick={()=>toggleFav(meal.idMeal)} className="p-2 border rounded">{isFav ? 'Unfav' : 'Fav'}</button>
            <button onClick={onClose} className="p-2 border rounded">Close</button>
          </div>
        </div>

        <div className="mt-4 grid md:grid-cols-2 gap-4">
          <img src={meal.strMealThumb} alt="" className="w-full rounded" />
          <div>
            <p className="mb-2"><strong>Category:</strong> {meal.strCategory}</p>
            <p className="mb-2"><strong>Area:</strong> {meal.strArea}</p>
            <h4 className="font-semibold mt-2">Ingredients</h4>
            <ul className="list-disc pl-5">
              {ingredients.map((it,i)=> <li key={i}>{it}</li>)}
            </ul>
          </div>
        </div>

        <div className="mt-4">
          <h4 className="font-semibold">Instructions</h4>
          <p style={{whiteSpace:'pre-wrap'}} className="mt-2 text-sm">{meal.strInstructions}</p>
          {meal.strYoutube && 
            <div className="mt-4">
              <h4 className="font-semibold">Video</h4>
              <a href={meal.strYoutube} target="_blank" rel="noreferrer" className="underline">{meal.strYoutube}</a>
            </div>
          }
        </div>
      </div>
    </div>
  )
}
