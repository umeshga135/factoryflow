'use client';

import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import type { VisionBoardSymbol, VisionBoardConnector } from '@/lib/types';

type VisionBoardState = {
  symbols: VisionBoardSymbol[];
  connectors: VisionBoardConnector[];
  selectedSymbolId: string | null;
  activeTool: 'select' | 'connect';
  snapToGrid: boolean;
};

type Action =
  | { type: 'ADD_SYMBOL'; payload: { type: string; x: number; y: number } }
  | { type: 'UPDATE_SYMBOL_POSITION'; payload: { id: string; x: number; y: number } }
  | { type: 'SELECT_SYMBOL'; payload: { id: string | null } }
  | { type: 'UPDATE_SYMBOL_DATA'; payload: { id: string; data: { [key: string]: any } } }
  | { type: 'ADD_CONNECTOR'; payload: { from: string; to: string } }
  | { type: 'SET_ACTIVE_TOOL'; payload: 'select' | 'connect' }
  | { type: 'RESIZE_SYMBOL'; payload: { id: string, width: number, height: number, x: number, y: number } }
  | { type: 'TOGGLE_SNAP_TO_GRID' };

const initialState: VisionBoardState = {
  symbols: [],
  connectors: [],
  selectedSymbolId: null,
  activeTool: 'select',
  snapToGrid: true,
};

function visionBoardReducer(state: VisionBoardState, action: Action): VisionBoardState {
  switch (action.type) {
    case 'ADD_SYMBOL':
      const newSymbol: VisionBoardSymbol = {
        id: `symbol-${Date.now()}`,
        type: action.payload.type,
        x: action.payload.x,
        y: action.payload.y,
        width: 150,
        height: 75,
        data: { label: action.payload.type },
      };
      return { ...state, symbols: [...state.symbols, newSymbol] };
    case 'UPDATE_SYMBOL_POSITION':
      return {
        ...state,
        symbols: state.symbols.map(s =>
          s.id === action.payload.id ? { ...s, x: action.payload.x, y: action.payload.y } : s
        ),
      };
    case 'RESIZE_SYMBOL':
        return {
            ...state,
            symbols: state.symbols.map(s =>
            s.id === action.payload.id ? { ...s, width: action.payload.width, height: action.payload.height, x: action.payload.x, y: action.payload.y } : s
            ),
        };
    case 'SELECT_SYMBOL':
      return { ...state, selectedSymbolId: action.payload.id };
    case 'UPDATE_SYMBOL_DATA':
        return {
            ...state,
            symbols: state.symbols.map(s =>
                s.id === action.payload.id ? { ...s, data: {...s.data, ...action.payload.data} } : s
            )
        }
    case 'ADD_CONNECTOR':
        const newConnector: VisionBoardConnector = {
            id: `conn-${Date.now()}`,
            from: action.payload.from,
            to: action.payload.to,
        }
        return {...state, connectors: [...state.connectors, newConnector]};
    case 'SET_ACTIVE_TOOL':
        return {...state, activeTool: action.payload, selectedSymbolId: null};
    case 'TOGGLE_SNAP_TO_GRID':
        return { ...state, snapToGrid: !state.snapToGrid };
    default:
      return state;
  }
}

const VisionBoardContext = createContext<{
  state: VisionBoardState;
  dispatch: React.Dispatch<Action>;
} | null>(null);

export function VisionBoardProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(visionBoardReducer, initialState);

  return (
    <VisionBoardContext.Provider value={{ state, dispatch }}>
      {children}
    </VisionBoardContext.Provider>
  );
}

export function useVisionBoard() {
  const context = useContext(VisionBoardContext);
  if (!context) {
    throw new Error('useVisionBoard must be used within a VisionBoardProvider');
  }
  return context;
}
