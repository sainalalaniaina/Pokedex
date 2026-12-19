import Link from "next/link"

type PokemonCardProps = {
  name: string;
  image: string | null;
  number: number;
  types: string[];
};

export default function PokemonCard({ name, image, number, types }: PokemonCardProps) {
  return (
    <Link
      href={`/pokemon/${number}`}
      style={{ textDecoration: "none", color: "inherit" }}
    >

    <div className="pokemon-card">
      {image && <img src={image} alt={name} width={96} height={96} />}
      <h2 style={{ textTransform: "capitalize" }}>{name}</h2>
      <p>#{String(number).padStart(3, "0")}</p>

      <div>
        {types.map((type) => (
          <span
            key={type}
            className={`type-badge type-${type.toLowerCase()}`}
          >
            {type}
          </span>
        ))}
      </div>
    </div>
    </Link>
  )
}