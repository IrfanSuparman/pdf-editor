import { create } from 'zustand';
import type { PDFDocument, EditorTool, AppMode } from '../types/pdf.types';

interface PDFStore {
  // Document state
  document: PDFDocument | null;
  currentPage: number;
  totalPages: number;
  zoom: number;

  // UI state
  activeTool: EditorTool;
  activeMode: AppMode;

  // Actions
  setDocument: (doc: PDFDocument | null) => void;
  setCurrentPage: (page: number) => void;
  setZoom: (zoom: number) => void;
  setActiveTool: (tool: EditorTool) => void;
  setActiveMode: (mode: AppMode) => void;
}

export const usePDFStore = create<PDFStore>((set) => ({
  document: null,
  currentPage: 1,
  totalPages: 0,
  zoom: 1.0,
  activeTool: 'select',
  activeMode: 'editor',

  setDocument: (doc) => set({ document: doc, currentPage: 1, totalPages: doc?.totalPages ?? 0 }),
  setCurrentPage: (page) => set({ currentPage: page }),
  setZoom: (zoom) => set({ zoom }),
  setActiveTool: (tool) => set({ activeTool: tool }),
  setActiveMode: (mode) => set({ activeMode: mode }),
}));