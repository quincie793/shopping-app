import React, { useState } from "react";
import "./ShoppingList.css"; 

interface Item {
  name: string;
  quantity: number;
  price: number;
  amount: number;
}

const ShoppingList: React.FC = () => {
  const [item, setItem] = useState<string>("");
  const [quantity, setQuantity] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [items, setItems] = useState<Item[]>([]);

  const handleAddItem = (): void => {
    if (!item.trim() || quantity <= 0 || price <= 0) {
      alert("Please enter valid item details");
      return;
    }

    const amount = quantity * price;
    const newItem: Item = { name: item, quantity, price, amount };
    setItems((prevItems) => [...prevItems, newItem]);

    setItem("");
    setQuantity(0);
    setPrice(0);
  };

  const grandTotal = items.reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="shopping-container">
      <div className="header-row">
        <input
          className="input"
          type="text"
          placeholder="Item"
          value={item}
          onChange={(e) => setItem(e.target.value)}
        />
        <input
          className="input"
          type="number"
          placeholder="Quantity"
          value={quantity || ""}
          onChange={(e) => setQuantity(Number(e.target.value))}
        />
        <input
          className="input"
          type="number"
          placeholder="Price Per Quantity"
          value={price || ""}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
        <button className="add-button" onClick={handleAddItem}>
          Add Item
        </button>
      </div>

      <div className="list-container">
        {items.map((entry, index) => (
          <div key={index} className="item-row">
            <div className="cell">{entry.name}</div>
            <div className="cell">{entry.quantity}</div>
            <div className="cell">{entry.price}</div>
            <div className="cell">{entry.amount}</div>
          </div>
        ))}
      </div>

      <h2 className="grand-total">Grand Total: {grandTotal}</h2>
    </div>
  );
};

export default ShoppingList;
