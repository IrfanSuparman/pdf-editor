export interface PDFDocument {
  file: File;
  name: string;
  totalPages: number;
  arrayBuffer: ArrayBuffer;
}

export interface PDFPage {
  pageNumber: number;
  width: number;
  height: number;
}

export type EditorTool = 'select' | 'text' | 'image' | 'pan';

export type AppMode = 'editor' | 'merger' | 'signer';