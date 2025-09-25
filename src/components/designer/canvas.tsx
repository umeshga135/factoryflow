'use client';

import React, { useRef, useState } from 'react';
import { useVisionBoard } from './vision-board-context';
import SymbolComponent from './SymbolComponent';

const GRID_SIZE = 20;

export function Canvas() {
  const { state, dispatch } = useVisionBoard();
  const canvasRef = useRef<HTMLDivElement>(null);
  const [draggingSymbol, setDraggingSymbol] = useState<{ id: string; offsetX: number; offsetY: number } | null>(null);
  const [resizingSymbol, setResizingSymbol] = useState<{ id: string, handle: string, startX: number, startY: number, startWidth: number, startHeight: number, startSymX: number, startSymY: number } | null>(null);

  const [canvasSize, setCanvasSize] = useState({ width: 1200, height: 800 });
  const [isResizingCanvas, setIsResizingCanvas] = useState<{ handle: string, startX: number, startY: number, startWidth: number, startHeight: number } | null>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const symbolType = e.dataTransfer.getData('symbolType');
    if (symbolType && canvasRef.current) {
      const rect = canvasRef.current.getBoundingClientRect();
      let x = e.clientX - rect.left;
      let y = e.clientY - rect.top;

      if (state.snapToGrid) {
        x = Math.round(x / GRID_SIZE) * GRID_SIZE;
        y = Math.round(y / GRID_SIZE) * GRID_SIZE;
      }

      dispatch({ type: 'ADD_SYMBOL', payload: { type: symbolType as any, x, y } });
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleMouseDownOnSymbol = (e: React.MouseEvent, symbolId: string) => {
    if (state.activeTool !== 'select' || e.button !== 0) return;
    e.stopPropagation();
    const symbol = state.symbols.find(s => s.id === symbolId);
    if (!symbol || !canvasRef.current) return;
    
    // Do not use canvasRef.current.getBoundingClientRect() here as it can be stale
    // Get it on the fly inside handleMouseMove
    const offsetX = e.clientX - symbol.x;
    const offsetY = e.clientY - symbol.y;

    setDraggingSymbol({ id: symbolId, offsetX, offsetY });
  };
  
  const handleResizeStart = (e: React.MouseEvent, id: string, handle: string) => {
    if (e.button !== 0) return;
    e.stopPropagation();
    const symbol = state.symbols.find(s => s.id === id);
    if (!symbol) return;
    setResizingSymbol({
      id,
      handle,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: symbol.width,
      startHeight: symbol.height,
      startSymX: symbol.x,
      startSymY: symbol.y,
    });
  };

  const handleCanvasResizeStart = (e: React.MouseEvent, handle: string) => {
    e.stopPropagation();
    setIsResizingCanvas({
      handle,
      startX: e.clientX,
      startY: e.clientY,
      startWidth: canvasSize.width,
      startHeight: canvasSize.height,
    });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isResizingCanvas) {
        const { handle, startX, startY, startWidth, startHeight } = isResizingCanvas;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        let newWidth = startWidth;
        let newHeight = startHeight;

        if (handle.includes('right')) newWidth = Math.max(300, startWidth + dx);
        if (handle.includes('left')) newWidth = Math.max(300, startWidth - dx);
        if (handle.includes('bottom')) newHeight = Math.max(300, startHeight + dy);
        if (handle.includes('top')) newHeight = Math.max(300, startHeight - dy);
        
        setCanvasSize({ width: newWidth, height: newHeight });
    } else if (resizingSymbol) {
        const { id, handle, startX, startY, startWidth, startHeight, startSymX, startSymY } = resizingSymbol;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;

        let newWidth = startWidth;
        let newHeight = startHeight;
        let newX = startSymX;
        let newY = startSymY;

        if (handle.includes('right')) newWidth = Math.max(20, startWidth + dx);
        if (handle.includes('left')) {
            newWidth = Math.max(20, startWidth - dx);
            newX = startSymX + dx;
        }
        if (handle.includes('bottom')) newHeight = Math.max(20, startHeight + dy);
        if (handle.includes('top')) {
            newHeight = Math.max(20, startHeight - dy);
            newY = startSymY + dy;
        }

        if (state.snapToGrid) {
            newX = Math.round(newX / GRID_SIZE) * GRID_SIZE;
            newY = Math.round(newY / GRID_SIZE) * GRID_SIZE;
            newWidth = Math.round(newWidth / GRID_SIZE) * GRID_SIZE;
            newHeight = Math.round(newHeight / GRID_SIZE) * GRID_SIZE;
        }

        dispatch({ type: 'RESIZE_SYMBOL', payload: { id, width: newWidth, height: newHeight, x: newX, y: newY } });

    } else if (draggingSymbol && canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        let x = e.clientX - rect.left - (draggingSymbol.offsetX - rect.left);
        let y = e.clientY - rect.top - (draggingSymbol.offsetY - rect.top);
        
        if (state.snapToGrid) {
          x = Math.round(x / GRID_SIZE) * GRID_SIZE;
          y = Math.round(y / GRID_SIZE) * GRID_SIZE;
        }

        const symbol = state.symbols.find(s=>s.id === draggingSymbol.id);
        if (!symbol) return;
        
        x = Math.max(0, Math.min(x, canvasSize.width - symbol.width));
        y = Math.max(0, Math.min(y, canvasSize.height - symbol.height));

        dispatch({ type: 'UPDATE_SYMBOL_POSITION', payload: { id: draggingSymbol.id, x, y } });
    }
  };

  const handleMouseUp = () => {
    setDraggingSymbol(null);
    setResizingSymbol(null);
    setIsResizingCanvas(null);
  };
  
  const handleCanvasClick = (e: React.MouseEvent) => {
    if (e.target === canvasRef.current) {
      dispatch({ type: 'SELECT_SYMBOL', payload: { id: null } });
    }
  }

  const canvasResizeHandles = ['top', 'right', 'bottom', 'left', 'top-right', 'bottom-right', 'bottom-left', 'top-left'];

  return (
    <div 
        className="relative h-full w-full flex-1 touch-none overflow-auto bg-muted/40 p-4 flex items-center justify-center"
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
    >
      <div
        ref={canvasRef}
        className="relative bg-white dark:bg-slate-800 shadow-lg"
        style={{ width: canvasSize.width, height: canvasSize.height }}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onClick={handleCanvasClick}
      >
        {canvasResizeHandles.map(handle => (
             <div
                key={handle}
                className={`absolute w-3 h-3 bg-card border-2 border-primary rounded-full z-30`}
                style={{
                    top: handle.includes('top') ? '-6px' : (handle.includes('bottom') ? 'auto' : '50%'),
                    bottom: handle.includes('bottom') ? '-6px' : 'auto',
                    left: handle.includes('left') ? '-6px' : (handle.includes('right') ? 'auto' : '50%'),
                    right: handle.includes('right') ? '-6px' : 'auto',
                    transform: (handle === 'top' || handle === 'bottom' || handle === 'left' || handle === 'right') ? 'translate(-50%, -50%)' : '',
                     cursor: 
                        handle.includes('top') && handle.includes('left') ? 'nwse-resize' :
                        handle.includes('top') && handle.includes('right') ? 'nesw-resize' :
                        handle.includes('bottom') && handle.includes('left') ? 'nesw-resize' :
                        handle.includes('bottom') && handle.includes('right') ? 'nwse-resize' :
                        handle.includes('top') || handle.includes('bottom') ? 'ns-resize' : 'ew-resize'
                }}
                onMouseDown={(e) => handleCanvasResizeStart(e, handle)}
            />
        ))}

        <div className="absolute top-0 left-0 w-full h-full bg-transparent" style={{
            backgroundImage: 'radial-gradient(circle, #ddd 1px, rgba(0, 0, 0, 0) 1px)',
            backgroundSize: `${GRID_SIZE}px ${GRID_SIZE}px`,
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
              onResizeStart={handleResizeStart}
              />
          ))}
        </div>
      </div>
    </div>
  );
}
