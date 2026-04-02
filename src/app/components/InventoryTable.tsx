"use client";

import { useState } from "react";

export interface Product {
  id: string;
  name: string;
  sku: string | null;
  quantity: number;
  createdAt: string;
  updatedAt: string;
}

interface Props {
  products: Product[];
  onUpdate: () => void;
}

export default function InventoryTable({ products, onUpdate }: Props) {
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editQty, setEditQty] = useState<string>("");
  const [editError, setEditError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const filtered = products.filter((p) => {
    const q = search.toLowerCase();
    return (
      p.name.toLowerCase().includes(q) ||
      (p.sku ?? "").toLowerCase().includes(q)
    );
  });

  const startEdit = (p: Product) => {
    setEditingId(p.id);
    setEditQty(String(p.quantity));
    setEditError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditQty("");
    setEditError("");
  };

  const saveEdit = async (id: string) => {
    const qty = Number(editQty);
    if (!Number.isInteger(qty) || qty < 0) {
      setEditError("Must be a non-negative integer.");
      return;
    }
    setSavingId(id);
    try {
      await fetch(`/api/products/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity: qty }),
      });
      setEditingId(null);
      onUpdate();
    } finally {
      setSavingId(null);
    }
  };

  const confirmDelete = (id: string) => setDeletingId(id);
  const cancelDelete = () => setDeletingId(null);

  const doDelete = async (id: string) => {
    await fetch(`/api/products/${id}`, { method: "DELETE" });
    setDeletingId(null);
    onUpdate();
  };

  return (
    <section className="inventory-section">
      <div className="inventory-header">
        <h2 className="section-title">Inventory</h2>
        <div className="search-wrap">
          <span className="search-icon">⌕</span>
          <input
            id="search"
            type="search"
            placeholder="Search by name or SKU…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📦</div>
          <p>{search ? "No products match your search." : "No products yet. Add one above!"}</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table className="inventory-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>SKU</th>
                <th>Quantity</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className={deletingId === p.id ? "row-deleting" : ""}>
                  <td className="cell-name">{p.name}</td>
                  <td className="cell-sku">{p.sku ?? <span className="na">—</span>}</td>
                  <td className="cell-qty">
                    {editingId === p.id ? (
                      <div className="edit-qty-wrap">
                        <input
                          type="number"
                          min="0"
                          step="1"
                          value={editQty}
                          onChange={(e) => {
                            setEditQty(e.target.value);
                            setEditError("");
                          }}
                          className={`qty-input ${editError ? "input-error" : ""}`}
                          autoFocus
                          onKeyDown={(e) => {
                            if (e.key === "Enter") saveEdit(p.id);
                            if (e.key === "Escape") cancelEdit();
                          }}
                        />
                        {editError && <p className="field-error">{editError}</p>}
                      </div>
                    ) : (
                      <span className="qty-badge">{p.quantity}</span>
                    )}
                  </td>
                  <td className="cell-actions">
                    {editingId === p.id ? (
                      <div className="action-btns">
                        <button
                          className="btn-save"
                          onClick={() => saveEdit(p.id)}
                          disabled={savingId === p.id}
                        >
                          {savingId === p.id ? "…" : "Save"}
                        </button>
                        <button className="btn-cancel" onClick={cancelEdit}>
                          Cancel
                        </button>
                      </div>
                    ) : deletingId === p.id ? (
                      <div className="action-btns">
                        <span className="confirm-text">Delete?</span>
                        <button className="btn-confirm-del" onClick={() => doDelete(p.id)}>
                          Yes
                        </button>
                        <button className="btn-cancel" onClick={cancelDelete}>
                          No
                        </button>
                      </div>
                    ) : (
                      <div className="action-btns">
                        <button className="btn-edit" onClick={() => startEdit(p)}>
                          ✎ Edit
                        </button>
                        <button className="btn-delete" onClick={() => confirmDelete(p.id)}>
                          🗑 Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="result-count">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</p>
        </div>
      )}
    </section>
  );
}
