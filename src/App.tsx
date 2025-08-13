const App = () => {
  return (
    <div className="min-h-screen bg-primary/10 p-8">
      <h1 className="text-3xl font-bold text-primary">Branded App</h1>
      <p className="text-secondary mt-2">
        API URL: {import.meta.env.VITE_API_URL}
      </p>

      <div className="mt-4 space-x-4">
        <button className="bg-primary text-white px-4 py-2 rounded-lg">Primary</button>
        <button className="bg-accent text-white px-4 py-2 rounded-lg">Accent</button>
        <button className="bg-secondary text-white px-4 py-2 rounded-lg">Secondary</button>
        <button className="bg-tertiary text-white px-4 py-2 rounded-lg">Tertiary</button>
      </div>
    </div>
  );
};

export default App;
