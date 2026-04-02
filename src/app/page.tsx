"use client";

import { useCallback, useEffect, useState } from "react";
import AddProductForm from "./components/AddProductForm";
import InventoryTable, { Product } from "./components/InventoryTable";
import ChatBox from "./components/ChatBox";

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchProducts = useCallback(async () => {
    const res = await fetch("/api/products");
    const data = await res.json();
    setProducts(data);
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return (
    <div className="page">
      <header className="site-header">
        <div className="header-inner">
          <div className="logo">
            <span className="logo-icon">◈</span>
            <span className="logo-text">Stockr</span>
          </div>
          <div className="header-meta">
            <span className="badge">{products.length} items</span>
          </div>
        </div>
      </header>

      <main className="main">
        <div className="container">
          <div className="hero">
            <h1 className="hero-title">Inventory Manager</h1>
            <p className="hero-sub">Track, update, and manage your product stock in one place.</p>
          </div>

          <div className="card">
            <AddProductForm onProductAdded={fetchProducts} />
          </div>

          <div className="card">
            {loading ? (
              <div className="loading-state">
                <div className="loader" />
                <p>Loading inventory…</p>
              </div>
            ) : (
              <InventoryTable products={products} onUpdate={fetchProducts} />
            )}
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <p>Stockr · Built with Next.js &amp; Prisma</p>
      </footer>
      <ChatBox products={products} />
    </div>
  );
}
