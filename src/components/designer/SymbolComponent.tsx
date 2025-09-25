
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useVisionBoard } from './vision-board-context';
import type { VisionBoardSymbol } from '@/lib/types';
import { Input } from '@/components/ui/input';

interface SymbolComponentProps {
  symbol: VisionBoardSymbol;
  onMouseDown: (e: React.MouseEvent, id: string) => void;
  onResizeStart: (e: React.MouseEvent, id: string, handle: string) => void;
}

export default function SymbolComponent({ symbol, onMouseDown, onResizeStart }: SymbolComponentProps) {
  const { state, dispatch } = useVisionBoard();
  const isSelected = state.selectedSymbolId === symbol.id;
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(symbol.data.label || '');

  const handleDoubleClick = () => {
    setIsEditing(true);
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEditText(e.target.value);
  };

  const handleEditBlur = () => {
    dispatch({ type: 'UPDATE_SYMBOL_DATA', payload: { id: symbol.id, data: { label: editText } } });
    setIsEditing(false);
  };
  
  const handleEditKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleEditBlur();
    }
  }

  const handleSymbolClick = (e: React.MouseEvent) => {
    e.stopPropagation(); // Prevent canvas click event
    if (state.activeTool === 'connect' && state.selectedSymbolId && state.selectedSymbolId !== symbol.id) {
        dispatch({ type: 'ADD_CONNECTOR', payload: { from: state.selectedSymbolId, to: symbol.id } });
        dispatch({ type: 'SELECT_SYMBOL', payload: { id: null }});
    } else {
        dispatch({ type: 'SELECT_SYMBOL', payload: { id: symbol.id } });
    }
  }
  
  const resizeHandles = ['top-left', 'top-right', 'bottom-left', 'bottom-right', 'top', 'bottom', 'left', 'right'];

  return (
    <div
      style={{
        position: 'absolute',
        left: symbol.x,
        top: symbol.y,
        width: symbol.width,
        height: symbol.height,
        border: `2px solid ${isSelected ? 'hsl(var(--primary))' : 'transparent'}`,
        boxShadow: isSelected ? '0 0 10px hsl(var(--primary) / 0.5)' : 'none'
      }}
      className="bg-card rounded-md p-2 flex flex-col items-center justify-center"
      onMouseDown={(e) => onMouseDown(e, symbol.id)}
      onClick={handleSymbolClick}
      onDoubleClick={handleDoubleClick}
    >
        <div className="w-full h-full cursor-move flex items-center justify-center">
            {isEditing ? (
                <Input
                value={editText}
                onChange={handleEditChange}
                onBlur={handleEditBlur}
                onKeyDown={handleEditKeyDown}
                autoFocus
                className="w-full h-full text-center bg-transparent border-none focus-visible:ring-0"
                onClick={(e) => e.stopPropagation()}
                onMouseDown={(e) => e.stopPropagation()}
                />
            ) : (
                <span className="text-sm text-center pointer-events-none">{symbol.data.label}</span>
            )}
        </div>
      {isSelected && resizeHandles.map(handle => (
        <div
          key={handle}
          className={`absolute w-3 h-3 bg-white border border-primary rounded-full cursor-nesw-resize`}
          style={{
            top: handle.includes('top') ? '-6px' : (handle.includes('bottom') ? 'auto' : '50%'),
            bottom: handle.includes('bottom') ? '-6px' : 'auto',
            left: handle.includes('left') ? '-6px' : (handle.includes('right') ? 'auto' : '50%'),
            right: handle.includes('right') ? '-6px' : 'auto',
            transform: (handle === 'top' || handle === 'bottom' || handle === 'left' || handle === 'right') ? 'translate(-50%, -50%)' : 'none',
            cursor: 
                handle.includes('top') && handle.includes('left') ? 'nwse-resize' :
                handle.includes('top') && handle.includes('right') ? 'nesw-resize' :
                handle.includes('bottom') && handle.includes('left') ? 'nesw-resize' :
                handle.includes('bottom') && handle.includes('right') ? 'nwse-resize' :
                handle.includes('top') || handle.includes('bottom') ? 'ns-resize' : 'ew-resize'
          }}
          onMouseDown={(e) => {
            e.stopPropagation();
            onResizeStart(e, symbol.id, handle);
          }}
        />
      ))}
    </div>
  );
}
