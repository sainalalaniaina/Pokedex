"use client"
import { useEffect, useState } from "react"
import PokemonCard from "./PokemonCard"
import Loading from "./loading"

type PokemonDetail = {
  id: number
  name: string
  sprites: { front_default: string | null }
  types: { type: { name: string } }[]
}

const url = "https://pokeapi.co/api/v2/pokemon?limit=100"

async function getPokemons() {
  const res = await fetch(url)
  const data = await res.json()

  const details = await Promise.all(
    data.results.map(async (p: { name: string; url: string }) => {
      const r = await fetch(p.url)
      return r.json()
    })
  )
  return details
}

export default function Home() {
  const [pokemons, setPokemons] = useState<PokemonDetail[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")

  useEffect(() => {
    getPokemons()
      .then(setPokemons)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])

  const filtered = pokemons.filter((pokemon) => {
    const text = search.toLowerCase()
    const matchName = pokemon.name.includes(text)
    const matchType = pokemon.types.some((t) => t.type.name.includes(text))
    return matchName || matchType
  })


  return (
    <div className="app">
      <h1>Pokédex</h1>
      {loading ? (
        <Loading />
      ) : (
        <>
          <input
            className="pokemon-search"
            type="text"
            placeholder="Rechercher par nom ou type..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="pokemon-grid">
            {filtered.map((pokemon) => (
              <PokemonCard
                key={pokemon.id}
                name={pokemon.name}
                image={pokemon.sprites.front_default}
                number={pokemon.id}
                types={pokemon.types.map((t) => t.type.name)}
              />
            ))}
            {filtered.length === 0 && <p>Aucun Pokémon trouvé.</p>}
          </div>
        </>
      )}
    </div>
  );
}