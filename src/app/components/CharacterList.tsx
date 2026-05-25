import { Character } from "../types";
import { CharacterCard } from "./CharacterCard";

export const CharacterList = ({ characters }: { characters: Character[] }) => (
  <div className="CharacterList">
    {characters.map((ch) => (
      <CharacterCard key={ch.id} character={ch} />
    ))}
  </div>
);