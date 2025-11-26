import React, { useState } from 'react'
import { createGenre } from './api/genre'

const GenrePage = () => {
  const [genre, setGenre] = useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await createGenre(genre)
      console.log("Created Genre:", res.data);
      setGenre("")

  } catch (error) {
    console.log(error)
   }
  }



  return (
    <div>
      <h1>Genre CRUD</h1>

      <h2>Create Genre</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={genre}
          placeholder="Genre Name"
          onChange={(e) => setGenre(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default GenrePage

