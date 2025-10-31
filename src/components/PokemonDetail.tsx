import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import "./PokemonDetail.css";

interface PokemonType {
  type: {
    name: string;
  };
}

interface PokemonAbility {
  ability: {
    name: string;
  };
}

interface Pokemon {
  name: string;
  sprites: {
    front_default: string;
  };
  types: PokemonType[];
  height: number;
  weight: number;
  abilities: PokemonAbility[];
}

const fetchPokemonDetail = async (name: string | undefined): Promise<Pokemon> => {
  console.log('Fetching pokemon with name:', name);
  try {
    const res = await axios.get(`http://localhost:8080/api/pokemon/${name}`);
    console.log('Pokemon data received:', res.data);
    return res.data;
  } catch (error) {
    console.error('Error fetching pokemon:', error);
    throw error;
  }
};

function PokemonDetail() {
  const { name } = useParams<{ name: string }>();
  console.log('Current pokemon name param:', name);
  const { data: pokemon, isLoading, error } = useQuery<Pokemon>({
    queryKey: ["pokemon", name],
    queryFn: () => fetchPokemonDetail(name),
    enabled: !!name
  });

  if (isLoading) return <p className="loading">Loading Pokémon...</p>;
  if (error) return <p className="loading">Error: {error instanceof Error ? error.message : 'Failed to load Pokémon'}</p>;
  if (!pokemon) return <p className="loading">No Pokémon data found</p>;

  return (
    <div className="detail-container">
      <div className="detail-card">
        <img
          src={pokemon.sprites.front_default || "placeholder.png"}
          alt={pokemon.name}
          className="pokemon-image"
        />
        <h1>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h1>

        <div className="types">
          {pokemon.types.map((t) => (
            <span key={t.type.name} className={`type-badge ${t.type.name}`}>
              {t.type.name}
            </span>
          ))}
        </div>

        <div className="info">
          <p><strong>Height:</strong> {pokemon.height}</p>
          <p><strong>Weight:</strong> {pokemon.weight}</p>
          <p>
            <strong>Abilities:</strong>{" "}
            {pokemon.abilities?.map((a) => a.ability?.name).join(", ")}
          </p>
        </div>

        <Link to="/" className="back-button">← Back to List</Link>
      </div>
    </div>
  );
}

export default PokemonDetail;
