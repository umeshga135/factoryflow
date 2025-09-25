
"use client";

import React, { useRef, useState } from 'react';
import { useVisionBoard } from './vision-board-context';
import SymbolComponent from './SymbolComponent';

export function Canvas() {
  const { state, dispatch } = useVisionBoard();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [draggingSymbol, setDraggingSymbol] = useState<{ id: string; offsetX: number; offsetY: number } | null>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const symbolType = e.dataTransfer.getData('symbolType');
    if (symbolType && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      // Adjust drop position to be relative to the canvas, not the viewport
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      dispatch({ type: 'ADD_SYMBOL', payload: { type: symbolType as any, x, y } });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleMouseDownOnSymbol = (e: React.MouseEvent, symbolId: string) => {
    if (state.activeTool !== 'select') return;
    e.stopPropagation(); // Prevent canvas click from firing
    const symbol = state.symbols.find(s => s.id === symbolId);
    if (!symbol) return;
    const offsetX = e.clientX - symbol.x;
    const offsetY = e.clientY - symbol.y;
    setDraggingSymbol({ id: symbolId, offsetX, offsetY });
  };
  
  const handleMouseMove = (e: React.MouseEvent) => {
    if (!draggingSymbol || !canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    let x = e.clientX - rect.left - draggingSymbol.offsetX;
    let y = e.clientY - rect.top - draggingSymbol.offsetY;
    
    // Constrain to canvas boundaries
    const symbol = state.symbols.find(s=>s.id === draggingSymbol.id);
    if (!symbol) return;
    
    x = Math.max(0, Math.min(x, rect.width - symbol.width));
    y = Math.max(0, Math.min(y, rect.height - symbol.height));

    dispatch({ type: 'UPDATE_SYMBOL_POSITION', payload: { id: draggingSymbol.id, x, y } });
  };

  const handleMouseUp = () => {
    setDraggingSymbol(null);
  };
  
  const handleCanvasClick = (e: React.MouseEvent) => {
    // Check if the click is on the canvas itself, not a child symbol
    if (e.target === canvasRef.current) {
      dispatch({ type: 'SELECT_SYMBOL', payload: { id: null } });
    }
  }

  return (
    <div 
        className="relative h-full w-full flex-1 touch-none overflow-auto bg-muted/40 p-4"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
    >
      <div
        ref={canvasRef}
        className="relative h-full w-full bg-white dark:bg-slate-800 shadow-lg"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={handleCanvasClick}
      >
        <div className="absolute top-0 left-0 w-full h-full bg-transparent" style={{
            backgroundImage: 'radial-gradient(circle, #ddd 1px, rgba(0, 0, 0, 0) 1px)',
            backgroundSize: '20px 20px',
            zIndex: 0,
        }}></div>
        <svg className="absolute top-0 left-0 h-full w-full" style={{ zIndex: 1 }}>
          <defs>
            <marker
              id="arrowhead"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 0 L 10 5 L 0 10 z" fill="hsl(var(--foreground))" opacity="0.7" />
            </marker>
          </defs>
          {state.connectors.map((conn) => {
            const fromSymbol = state.symbols.find((s) => s.id === conn.from);
            const toSymbol = state.symbols.find((s) => s.id === conn.to);
            if (!fromSymbol || !toSymbol) return null;

            const x1 = fromSymbol.x + fromSymbol.width / 2;
            const y1 = fromSymbol.y + fromSymbol.height / 2;
            const x2 = toSymbol.x + toSymbol.width / 2;
            const y2 = toSymbol.y + toSymbol.height / 2;

            return (
              <line
                key={conn.id}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="hsl(var(--foreground))"
                strokeWidth="2"
                opacity="0.7"
                markerEnd="url(#arrowhead)"
              />
            );
          })}
        </svg>
        <div className="relative w-full h-full" style={{ zIndex: 2 }}>
          {state.symbols.map((symbol) => (
              <SymbolComponent
              key={symbol.id}
              symbol={symbol}
              onMouseDown={handleMouseDownOnSymbol}
              />
          ))}
        </div>
      </div>
    </div>
  );
}
