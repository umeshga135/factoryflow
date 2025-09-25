
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useVisionBoard } from './vision-board-context';
import type { VisionBoardSymbol } from '@/lib/types';
import { Input } from '@/components/ui/input';

interface SymbolComponentProps {
  symbol: VisionBoardSymbol;
  onMouseDown: (e: React.MouseEvent, id: string) => void;
}

export default function SymbolComponent({ symbol, onMouseDown }: SymbolComponentProps) {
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

  return (
    <div
      style={{
        position: 'absolute',
        left: symbol.x,
        top: symbol.y,
        width: symbol.width,
        height: symbol.height,
        border: `2px solid ${isSelected ? 'hsl(var(--primary))' : 'hsl(var(--border))'}`,
        boxShadow: isSelected ? '0 0 10px hsl(var(--primary) / 0.5)' : 'none'
      }}
      className="bg-card rounded-md p-2 flex flex-col items-center justify-center cursor-move"
      onMouseDown={(e) => onMouseDown(e, symbol.id)}
      onClick={handleSymbolClick}
      onDoubleClick={handleDoubleClick}
    >
      {isEditing ? (
        <Input
          value={editText}
          onChange={handleEditChange}
          onBlur={handleEditBlur}
          onKeyDown={handleEditKeyDown}
          autoFocus
          className="w-full h-full text-center bg-transparent border-none focus-visible:ring-0"
        />
      ) : (
        <span className="text-sm text-center">{symbol.data.label}</span>
      )}
    </div>
  );
}
