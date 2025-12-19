"use client";
import { useState, useEffect } from "react";

export default function PokemonAssessment() {
  const [pokemonList, setPokemonList] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [activeTypeDetails, setActiveTypeDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("https://pokeapi.co/api/v2/pokemon?limit=10&offset=0")
      .then((res) => res.json())
      .then((data) => setPokemonList(data.results));
  }, []);

  const handlePokemonClick = async (pokemon) => {
    setLoading(true);
    const res = await fetch(pokemon.url);
    const data = await res.json();
    setSelectedPokemon(data);

    if (data.types.length > 0) {
      handleTypeClick(data.types[0].type.url);
    }
    setLoading(false);
  };

  const handleTypeClick = async (typeUrl) => {
    const res = await fetch(typeUrl);
    const data = await res.json();
    setActiveTypeDetails(data);
  };

  return (
    <div className="flex flex-col md:flex-row min-h-screen font-sans p-4 gap-4">
      <div className="w-full md:w-1/2 border border-gray-400 rounded-sm">
        <h1 className="text-2xl font-bold p-4">Pokémon Table</h1>
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-100 border-y border-gray-400">
              <th className="p-2 border-r border-gray-400 w-16">Sr. No.</th>
              <th className="p-2">Poke Name</th>
            </tr>
          </thead>
          <tbody>
            {pokemonList.map((p, index) => (
              <tr
                key={p.name}
                className="border-b border-gray-300 cursor-pointer hover:bg-gray-50"
                onClick={() => handlePokemonClick(p)}
              >
                <td className="p-3 border-r border-gray-400 text-center">
                  {index + 1}
                </td>
                <td className="p-3 capitalize">{p.name}</td>
              </tr>
            ))}

            {[...Array(5)].map((_, i) => (
              <tr key={i} className="border-b border-gray-300 h-12">
                <td className="border-r border-gray-400"></td>
                <td></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="flex justify-between items-center p-3 text-sm font-semibold">
          <span>Total: 200</span>
          <div className="flex gap-4 items-center">
            <button className="text-gray-600 hover:underline">Prev.</button>
            <span className="border px-2 py-1">1</span>
            <button className="text-gray-600 hover:underline">Next</button>
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2 p-4">
        {selectedPokemon ? (
          <>
            <h2 className="text-2xl font-bold mb-4 capitalize">
              Pokémon Types ({selectedPokemon.name})
            </h2>

            <div className="flex border-b border-gray-400 mb-6">
              {selectedPokemon.types.map((t) => (
                <button
                  key={t.type.name}
                  onClick={() => handleTypeClick(t.type.url)}
                  className={`px-8 py-2 capitalize border-r border-gray-400 ${
                    activeTypeDetails?.name === t.type.name
                      ? "bg-gray-300 font-bold"
                      : "bg-gray-100"
                  }`}
                >
                  {t.type.name}
                </button>
              ))}
            </div>

            {activeTypeDetails && (
              <div className="space-y-4 text-lg">
                <p>
                  <span className="font-semibold">Game Indices:</span>{" "}
                  {activeTypeDetails.game_indices?.length || 0}
                </p>
                <p>
                  <span className="font-semibold">Moves:</span>{" "}
                  {activeTypeDetails.moves?.length || 0}
                </p>
              </div>
            )}
          </>
        ) : (
          <p className="text-gray-500 italic mt-10">
            Select a Pokémon from the table to see types and details.
          </p>
        )}
      </div>
    </div>
  );
}
