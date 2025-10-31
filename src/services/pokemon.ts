import api from './api';
import type { PokemonListResponse, Pokemon } from '../types/pokemon';

export const pokemonService = {
  // Get paginated list of pokemon
  getPokemons: async (page: number, limit: number): Promise<PokemonListResponse> => {
    const offset = (page - 1) * limit;
    const { data } = await api.get<PokemonListResponse>(`/pokemon?limit=${limit}&offset=${offset}`);
    return data;
  },

  // Get single pokemon details
  getPokemon: async (name: string): Promise<Pokemon> => {
    const { data } = await api.get<Pokemon>(`/pokemon/${name}`);
    return data;
  },
};