"use client"
import { useEffect, useState } from "react"
import { useParams } from "next/navigation"
import Link from "next/link"

type PokemonFull = {
  id: number
  name: string
  height: number
  weight: number
  sprites: { other: { "official-artwork": { front_default: string | null } } }
  types: { type: { name: string } }[]
  abilities: { ability: { name: string } }[]
  stats: { base_stat: number; stat: { name: string } }[]
}

export default function PokemonPage() {
  const { id } = useParams<{ id: string }>()
  const [pokemon, setPokemon] = useState<PokemonFull | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`https://pokeapi.co/api/v2/pokemon/${id}`)
      .then((res) => res.json())
      .then(setPokemon)
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [id])

  if (loading) return <p>Chargement...</p>
  if (!pokemon) return <p>Pokémon introuvable.</p>

    const mainType = pokemon.types[0].type.name

  return (
    <div>
      <Link href="/" className="back-link">Revenir à tous les Pokémon</Link>

      <div className="detail">
        <div className={`detail-header type-${mainType}`}>
          <img
            src={pokemon.sprites.other["official-artwork"].front_default ?? ""}
            alt={pokemon.name}
            width={200}
          />
          <h1>{pokemon.name} #{String(pokemon.id).padStart(3, "0")}</h1>
          <div>
            {pokemon.types.map((t) => (
              <span
                key={t.type.name}
                className={`type-badge type-${t.type.name}`}
              >
                {t.type.name}
              </span>
            ))}
          </div>
        </div>

        <div className="detail-body">
          <div className="info">
            <div><strong>{pokemon.height / 10} m</strong><br />Taille</div>
            <div><strong>{pokemon.weight / 10} kg</strong><br />Poids</div>
          </div>

          <h2>Capacités</h2>
          <ul>
            {pokemon.abilities.map((a) => (
              <li key={a.ability.name}>{a.ability.name}</li>
            ))}
          </ul>

          <h2>Statistiques</h2>
          {pokemon.stats.map((s) => (
            <div className="stat" key={s.stat.name}>
              <span className="stat-name">{s.stat.name}</span>
              <strong>{s.base_stat}</strong>
              <progress className="stat-bar" value={s.base_stat} max={100} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}