"use client";

import { useState } from "react";

interface Props {
  onProductAdded: () => void;
}

export default function AddProductForm({ onProductAdded }: Props) {
  const [name, setName] = useState("");
  const [sku, setSku] = useState("");
  const [quantity, setQuantity] = useState("0");
  const [errors, setErrors] = useState<{ name?: string; quantity?: string }>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const errs: { name?: string; quantity?: string } = {};
    if (!name.trim()) errs.name = "Product name is required.";
    const qty = Number(quantity);
    if (quantity === "" || !Number.isInteger(qty))
      errs.quantity = "Quantity must be a whole number.";
    else if (qty < 0) errs.quantity = "Quantity cannot be negative.";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setErrors({});
    setLoading(true);

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, sku, quantity: Number(quantity) }),
      });

      if (!res.ok) {
        const data = await res.json();
        setErrors({ name: data.error });
        return;
      }

      setName("");
      setSku("");
      setQuantity("0");
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2000);
      onProductAdded();
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="add-form" onSubmit={handleSubmit} noValidate>
      <h2 className="form-title">Add Product</h2>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name <span className="required">*</span></label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. Wireless Keyboard"
            className={errors.name ? "input-error" : ""}
            autoComplete="off"
          />
          {errors.name && <p className="field-error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="sku">SKU <span className="optional">(optional)</span></label>
          <input
            id="sku"
            type="text"
            value={sku}
            onChange={(e) => setSku(e.target.value)}
            placeholder="e.g. KB-2024-BLK"
            autoComplete="off"
          />
        </div>

        <div className="field field-qty">
          <label htmlFor="quantity">Quantity <span className="required">*</span></label>
          <input
            id="quantity"
            type="number"
            min="0"
            step="1"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            className={errors.quantity ? "input-error" : ""}
          />
          {errors.quantity && <p className="field-error">{errors.quantity}</p>}
        </div>
      </div>

      <button type="submit" className="btn-add" disabled={loading}>
        {loading ? (
          <span className="spinner" />
        ) : success ? (
          "✓ Added!"
        ) : (
          "+ Add Product"
        )}
      </button>
    </form>
  );
}
