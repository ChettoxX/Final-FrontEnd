"use client";

import { useEffect, useState } from "react";
import { Character } from "./types";
import { getCharacters } from "@/app/lib/characters";
import { CharacterList } from "./components/CharacterList";
import { Filtro } from "./components/Filtro";
import { Paginador } from "./components/Paginador";

export default function Home() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [name, setName] = useState("");
  const [searchName, setSearchName] = useState("");
  const [gender, setGender] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setPage(1);
  }, [searchName, gender, status]);

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      setError("");

      const data = await getCharacters(page, searchName, gender, status);

      if (!data) {
        setCharacters([]);
        setTotalPages(1);
        setError("No existen personajes con esos filtros");
      } else {
        setCharacters(data.results);
        setTotalPages(data.info.pages);
      }

      setLoading(false);
    };

    fetchCharacters();
  }, [page, searchName, gender, status]);

  return (
    <main className="Home">
      <h1>Final de cosas de Ricardo y Mortirio</h1>

      <Filtro
        name={name}
        setName={setName}
        searchName={searchName}
        setSearchName={setSearchName}
        gender={gender}
        setGender={setGender}
        status={status}
        setStatus={setStatus}
      />

      {loading && <p>Cargando personajes...</p>}

      {!loading && error && <p>{error}</p>}

      {!loading && !error && characters.length === 0 && <p>No existen resultados</p>}

      {!loading && !error && characters.length > 0 && (
        <>
          <CharacterList characters={characters} />
          <Paginador page={page} totalPages={totalPages} setPage={setPage} />
        </>
      )}
    </main>
  );
}

