import './PokemonSkeleton.css';

export function PokemonSkeleton() {
  return (
    <div className="pokemon-skeleton">
      <div className="skeleton-image"></div>
      <div className="skeleton-content">
        <div className="skeleton-title"></div>
      </div>
    </div>
  );
}

export function PokemonListSkeleton() {
  return (
    <div className="list">
      {[...Array(5)].map((_, index) => (
        <PokemonSkeleton key={index} />
      ))}
    </div>
  );
}