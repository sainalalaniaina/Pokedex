type PokemonCardProps = {
  name: string;
  image: string | null;
  number: number;
  types: string[];
};

export default function PokemonCard({ name, image, number, types }: PokemonCardProps) {
  return (
    <div className="pokemon-card">
      {image && <img src={image} alt={name} width={96} height={96} />}
      <h2>{name}</h2>
      <p>#{number}</p>
      <p>{types.join(', ')}</p>
    </div>
  );
}