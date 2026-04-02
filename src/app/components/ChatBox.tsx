// @ts-nocheck
"use client";

import { useChat } from "@ai-sdk/react";
import { useState, useEffect, useRef } from "react";
import { Product } from "./InventoryTable";

export default function ChatBox({ products }: { products: Product[] }) {
  const [isOpen, setIsOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat({
    body: {
      inventoryContext: products,
    },
  });

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!isOpen) {
    return (
      <button 
        onClick={() => setIsOpen(true)}
        style={{
          position: 'fixed',
          bottom: '32px',
          right: '32px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'linear-gradient(135deg, var(--accent), var(--accent-h))',
          color: 'white',
          border: 'none',
          boxShadow: '0 4px 24px rgba(108,99,255,0.4)',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '28px',
          zIndex: 100,
          transition: 'transform 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
        onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        ✨
      </button>
    );
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '32px',
      right: '32px',
      width: '380px',
      height: '600px',
      maxHeight: '80vh',
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow), var(--shadow-glow)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      display: 'flex',
      flexDirection: 'column',
      zIndex: 100,
      overflow: 'hidden'
    }}>
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        background: 'rgba(255,255,255,0.03)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ color: 'var(--accent-h)', fontSize: '18px' }}>✨</span>
          <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 600, color: 'var(--text-1)' }}>ChatGP2</h3>
        </div>
        <button 
          onClick={() => setIsOpen(false)}
          style={{ 
            background: 'transparent', 
            border: 'none', 
            color: 'var(--text-3)', 
            cursor: 'pointer', 
            fontSize: '20px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            width: '28px',
            height: '28px',
            borderRadius: '50%',
            transition: 'background 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
          onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}
        >×</button>
      </div>
      
      <div style={{
        flex: 1,
        overflowY: 'auto',
        padding: '20px',
        display: 'flex',
        flexDirection: 'column',
        gap: '16px'
      }}>
        {messages.filter(m => m.role !== 'system').length === 0 && (
          <div style={{ 
            color: 'var(--text-3)', 
            fontSize: '14px', 
            textAlign: 'center', 
            marginTop: '40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px',
            alignItems: 'center'
          }}>
            <p>I can help you analyze your inventory.</p>
            <div style={{ opacity: 0.7, fontSize: '13px' }}>
              Try asking:<br/>
              "What's in low stock?"<br/>
              "What are my most expensive items?"
            </div>
          </div>
        )}
        
        {messages.filter(m => m.role !== 'system').map(m => (
          <div key={m.id} style={{
            alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
            background: m.role === 'user' ? 'linear-gradient(135deg, var(--accent), var(--accent-h))' : 'rgba(255,255,255,0.06)',
            color: m.role === 'user' ? '#fff' : 'var(--text-1)',
            padding: '12px 16px',
            borderRadius: '16px',
            borderBottomRightRadius: m.role === 'user' ? '4px' : '16px',
            borderBottomLeftRadius: m.role === 'assistant' ? '4px' : '16px',
            maxWidth: '85%',
            fontSize: '14px',
            lineHeight: '1.6',
            boxShadow: m.role === 'user' ? '0 4px 12px rgba(108,99,255,0.2)' : 'none',
            whiteSpace: 'pre-wrap'
          }}>
            {m.content}
          </div>
        ))}
        {isLoading && (
          <div style={{ 
            alignSelf: 'flex-start', 
            background: 'rgba(255,255,255,0.06)',
            padding: '12px 16px',
            borderRadius: '16px',
            borderBottomLeftRadius: '4px',
            display: 'flex',
            gap: '6px'
          }}>
            <div className="spinner" style={{ width: '14px', height: '14px', borderWidth: '2px', borderColor: 'rgba(255,255,255,0.1)', borderTopColor: 'var(--accent-h)' }} />
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      <form onSubmit={handleSubmit} style={{
        padding: '16px',
        borderTop: '1px solid var(--border)',
        background: 'rgba(0,0,0,0.2)',
        display: 'flex',
        gap: '10px'
      }}>
        <input
          value={input}
          onChange={handleInputChange}
          placeholder="Ask a question..."
          style={{
            flex: 1,
            background: 'rgba(255,255,255,0.05)',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius-md)',
            padding: '12px 16px',
            color: 'var(--text-1)',
            fontSize: '14px',
            outline: 'none',
            transition: 'border-color 0.2s, background 0.2s',
          }}
          onFocus={(e) => {
            e.currentTarget.style.borderColor = 'var(--accent)';
            e.currentTarget.style.background = 'rgba(108,99,255,0.05)';
          }}
          onBlur={(e) => {
            e.currentTarget.style.borderColor = 'var(--border)';
            e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
          }}
        />
        <button 
          type="submit" 
          disabled={!input.trim() || isLoading} 
          style={{
            background: input.trim() && !isLoading ? 'var(--accent)' : 'rgba(255,255,255,0.05)',
            border: 'none',
            color: input.trim() && !isLoading ? '#fff' : 'var(--text-3)',
            cursor: input.trim() && !isLoading ? 'pointer' : 'not-allowed',
            padding: '0 16px',
            borderRadius: 'var(--radius-md)',
            fontWeight: 600,
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          ↑
        </button>
      </form>
    </div>
  );
}
