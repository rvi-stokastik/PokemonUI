import { Link } from "react-router-dom";
import { useInfiniteQuery } from "@tanstack/react-query";
import type { PokemonListItem } from "../types/pokemon";
import { pokemonService } from "../services/pokemon";
import { PokemonListSkeleton } from "./PokemonSkeleton";
import { ErrorBoundary } from "./ErrorBoundary";
import "./PokemonList.css";

interface PokemonListItem {
  name: string;
  url: string;
}

interface PokemonListResponse {
  results: PokemonListItem[];
  next: string | null;
  count: number;
}

const ITEMS_PER_PAGE = 20;

function PokemonList() {
  const {
    data,
    isLoading,
    error,
    hasNextPage,
    fetchNextPage,
    isFetchingNextPage
  } = useInfiniteQuery({
    queryKey: ["pokemonList"],
    queryFn: ({ pageParam = 1 }) => pokemonService.getPokemons(pageParam, ITEMS_PER_PAGE),
    getNextPageParam: (lastPage, allPages) => {
      return lastPage.next ? allPages.length + 1 : undefined;
    },
    initialPageParam: 1,
    staleTime: 5 * 60 * 1000, // Cache for 5 minutes
    retry: 2
  });

  return (
    <ErrorBoundary>
      <div className="container">
        <h1 className="title">Pokémon Explorer</h1>

        {isLoading ? (
          <PokemonListSkeleton />
        ) : error ? (
          <div className="error-message">
            {error instanceof Error ? error.message : 'An error occurred while loading Pokémon'}
          </div>
        ) : !data ? (
          <div className="no-data">No Pokémon found</div>
        ) : (
          <>
            <div className="list">
              {data.pages.flatMap(page => page.results).map((pokemon: PokemonListItem) => (
                <Link
                  to={`/pokemon/${pokemon.name}`}
                  key={pokemon.name}
                  className="card"
                  aria-label={`View details for ${pokemon.name}`}
                >
                  <img
                    src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${getIdFromUrl(
                      pokemon.url
                    )}.png`}
                    alt={pokemon.name}
                    loading="lazy"
                  />
                  <h3>{pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h3>
                </Link>
              ))}
            </div>

            {hasNextPage && (
              <button
                onClick={() => fetchNextPage()}
                disabled={isFetchingNextPage}
                className="load-more-button"
                aria-label={isFetchingNextPage ? 'Loading more Pokémon...' : 'Load more Pokémon'}
              >
                {isFetchingNextPage ? (
                  <>
                    <span className="loading-spinner"></span>
                    Loading more...
                  </>
                ) : (
                  'Load More'
                )}
              </button>
            )}

            {isFetchingNextPage && <PokemonListSkeleton />}
          </>
        )}
      </div>
    </ErrorBoundary>
  );
}

function getIdFromUrl(url: string): string {
  const parts = url.split("/").filter(Boolean);
  return parts[parts.length - 1];
}

export default PokemonList;
