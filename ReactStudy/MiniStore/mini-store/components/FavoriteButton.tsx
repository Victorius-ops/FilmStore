"use client"
import { useState } from "react"

export function FavoriteButton() {
  const [liked, setLiked] = useState(false)

  return (
    <button onClick={() => setLiked(!liked)}>
      {liked ? "❤️ В избранном" : "🤍 В избранное"}
    </button>
  )
}