import { useRef, useState } from 'react';
import { loadPDFFromFile } from '../utils/pdfLoader';
import { usePDFStore } from '../store/usePDFStore';

export default function FileUpload() {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const setDocument = usePDFStore((s) => s.setDocument);

  async function handleFile(file: File) {
    if (!file.name.endsWith('.pdf')) {
      setError('File harus berformat .pdf');
      return;
    }
    setError(null);
    setIsLoading(true);
    try {
      const loaded = await loadPDFFromFile(file);
      setDocument(loaded);
    } catch (e) {
      setError('Gagal membuka PDF. Pastikan file tidak rusak atau terenkripsi.');
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setIsDragging(false);
        const file = e.dataTransfer.files[0];
        if (file) handleFile(file);
      }}
      onClick={() => inputRef.current?.click()}
      className={`flex flex-col items-center justify-center w-full h-72 border-2 border-dashed rounded-xl cursor-pointer transition-colors
        ${isDragging ? 'border-blue-500 bg-blue-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept=".pdf"
        className="hidden"
        onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }}
      />
      {isLoading ? (
        <p className="text-blue-600 font-medium">Memuat PDF...</p>
      ) : (
        <>
          <div className="text-5xl mb-4">📄</div>
          <p className="text-gray-600 font-medium">Drag & drop PDF di sini</p>
          <p className="text-gray-400 text-sm mt-1">atau klik untuk pilih file</p>
        </>
      )}
      {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
    </div>
  );
}