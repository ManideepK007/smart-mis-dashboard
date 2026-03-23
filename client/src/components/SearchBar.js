import { useState } from "react";
import { filterData } from "../services/api";

function SearchBar({ setData }) {
  const [key, setKey] = useState("");
  const [value, setValue] = useState("");

  const handleSearch = async () => {
    try {
      const res = await filterData(key, value);
      setData(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="mb-3">
      <input
        placeholder="Column"
        onChange={(e) => setKey(e.target.value)}
      />
      <input
        placeholder="Value"
        onChange={(e) => setValue(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
    </div>
  );
}

export default SearchBar;