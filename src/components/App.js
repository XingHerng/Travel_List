import React, { useState } from "react";
import ReactDOM from "react-dom/client";

// Initial packing items
const initialItems = [
  { id: 1, description: "Shirt", quantity: 5, packed: false },
  { id: 2, description: "Pants", quantity: 2, packed: false },
];

function Logo() {
  return <h1>My Travel List</h1>;
}

function Form({onAddItems}) {
  
  const [description, setDescription] = useState("");
  const [selection, setSelection] = useState("1");

  function handleSubmit(e) {
    e.preventDefault();

    const newItem = {
      id: Date.now(),
      description: description,
      quantity: Number(selection),
      packed : false,

    }
    onAddItems(newItem)
    setDescription("");
    setSelection("1");
  }



  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>

      <select value={selection} onChange={(e) => setSelection(e.target.value)}>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        <option value="5">5</option>
        <option value="6">6</option>
        <option value="7">7</option>
        <option value="8">8</option>
        <option value="9">9</option>
        <option value="10">10</option>
      </select>

      <input
        type="text"
        value={description}
        placeholder="Item..."
        onChange={(e) => setDescription(e.target.value)}
      />

      <button>ADD</button>
    </form>
  );
}

// ✅ PackingList now receives items + toggle from props
function PackingList({ items, onTogglePacked, onDeleteItem }) {
  return (
    <div className="list">
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            <span
              onClick={() => onTogglePacked(item.id)}
              style={{
                textDecoration: item.packed ? "line-through" : "none",
                cursor: "pointer",
              }}
            >
              {item.description} ({item.quantity})
            </span>

            <button 
              onClick={() => onDeleteItem(item.id)} 
            >
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Stats({ items }) {
  if (items.length === 0)
    return (
      <footer className="stats">
        <em>You have no items. Start adding some! ✈️</em>
      </footer>
    );

  const total = items.length;
  const packed = items.filter((item) => item.packed).length;
  const percentage = Math.round((packed / total) * 100);

  return (
    <footer className="stats">
      <em>
        You have {total} items in the list. You already packed {packed} (
        {percentage}%).
      </em>
    </footer>
  );
}

function App() {
  const [items, setItems] = useState(initialItems);

    function handleAddItems(item){
    setItems(prevItems => [...prevItems, item]);
  }


  function handleTogglePacked(id) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, packed: !item.packed } : item
      )
    );
  }

  function handleDeleteItem(id){
    setItems((prev) => prev.filter((item) => item.id !== id));
  }


  return (
    <div className="app">
      <Logo />
      <Form onAddItems={handleAddItems}/>
      <PackingList items={items} onTogglePacked={handleTogglePacked} onDeleteItem={handleDeleteItem} />
      <Stats  items={items} />
    </div>
  );
}

export default App;
