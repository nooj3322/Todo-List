import React, { useState } from "react";
import "./InputBox.css";

function InputBox({ addItem }) {
  const [text, setText] = useState("");

  const handleAdd = () => {
    addItem(text);
    setText("");
  };

  return (
    <div className="inputBox">
      <input
        className="inputField"
        type="text"
        placeholder="Enter Your Question..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="addBtn"
        onClick={handleAdd}
      >
        Add
      </button>
    </div>
  );
}

export default InputBox;