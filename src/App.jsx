import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [list, setList] = useState(
    JSON.parse(localStorage.getItem("names")) );

  const addName = () => {
    const newList = [...list, name];
    setList(newList);
    localStorage.setItem("names", JSON.stringify(newList));
    setName("");
  };

  return (
    <div>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button onClick={addName}>Добавить</button>

 <ul>{list.map((n, i) => <li key={i}>{n}</li>)}</ul>

    </div>
  );
}
