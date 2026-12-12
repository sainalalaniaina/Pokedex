import PokemonCard from './PokemonCard';
import type { PokemonApiResponse } from './types';

async function getPokemons(): Promise<PokemonApiResponse[]> {
  const promises: Promise<PokemonApiResponse>[] = [];

  for (let id = 1; id <= 100; id++) {
    promises.push(
      fetch(`https://pokeapi.co/api/v2/pokemon/${id}`).then((res) => res.json())
    );
  }

  return Promise.all(promises);
}

export default async function Home() {
  const pokemons = await getPokemons();

  return (
    <div className="app">
      <h1>Pokédex</h1>
      <div className="pokemon-grid">
        {pokemons.map((pokemon) => (
          <PokemonCard
            key={pokemon.id}
            name={pokemon.name}
            image={pokemon.sprites.front_default}
            number={pokemon.id}
            types={pokemon.types.map((t) => t.type.name)}
          />
        ))}
      </div>
    </div>
  );
}