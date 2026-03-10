import FileUpload from './components/FileUpload';
import { usePDFStore } from './store/usePDFStore';

function App() {
  const document = usePDFStore((s) => s.document);

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm px-6 py-4 flex items-center gap-3">
        <span className="text-2xl">PDF</span>
        <h1 className="text-xl font-bold text-gray-800">PDF Editor</h1>
      </header>

      <main className="max-w-4xl mx-auto mt-12 px-4">
        {!document ? (
          <div>
            <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
              Upload PDF untuk memulai
            </h2>
            <FileUpload />
          </div>
        ) : (
          <div className="bg-white rounded-xl shadow p-6">
            <p className="text-green-600 font-semibold text-lg">PDF berhasil dimuat!</p>
            <p className="text-gray-600 mt-2">File: <strong>{document.name}</strong></p>
            <p className="text-gray-600">Total halaman: <strong>{document.totalPages}</strong></p>
            <button
              onClick={() => usePDFStore.getState().setDocument(null)}
              className="mt-4 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors text-sm"
            >
              Ganti file
            </button>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;