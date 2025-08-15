// Simple test App to verify basic setup
function App() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg">
        <h1 className="text-3xl font-bold text-blue-500 mb-4">Twitter Clone</h1>
        <p className="text-gray-600">Frontend is working! ✅</p>
        <div className="mt-4 space-y-2">
          <div className="bg-blue-100 p-2 rounded">Tailwind CSS: Working ✅</div>
          <div className="bg-green-100 p-2 rounded">React: Working ✅</div>
          <div className="bg-purple-100 p-2 rounded">TypeScript: Working ✅</div>
        </div>
      </div>
    </div>
  );
}

export default App;
