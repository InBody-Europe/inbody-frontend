import { useState } from "react";
import { SearchInput } from "../../components/SearchPanel";

export function Empty() {
  const [query, setQuery] = useState("");
  return (
    <div style={{ maxWidth: 360 }}>
      <SearchInput id="search-empty" query={query} onQuery={setQuery} onSubmit={() => {}} active />
    </div>
  );
}

export function Typed() {
  const [query, setQuery] = useState("InBody 970");
  return (
    <div style={{ maxWidth: 360 }}>
      <SearchInput id="search-typed" query={query} onQuery={setQuery} onSubmit={() => {}} active />
    </div>
  );
}
