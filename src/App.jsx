import React, { useState } from "react";
import "./App.css";
import InputBox from "./components/InputBox";
import ListItem from "./components/ListItem";

function App() {
  const [items, setItems] = useState([]);

  const addItem = (text) => {
    if (text.trim() === "") return;
    setItems([...items, text]);
  };

  const deleteItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="heading">Todo App</h1>

        <InputBox addItem={addItem} />

        {items.map((item, index) => (
          <ListItem
            key={index}
            item={item}
            index={index}
            deleteItem={deleteItem}
          />
        ))}
      </div>
    </div>
  );
}

export default App;