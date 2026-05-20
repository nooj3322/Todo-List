import React from "react";
import "./ListItem.css";

function ListItem({ item, index, deleteItem }) {
  return (
    <div className="itemBox">
      <span className="text">{item}</span>

      <button
        className="deleteBtn"
        onClick={() => deleteItem(index)}
      >
        Delete
      </button>
    </div>
  );
}

export default ListItem;