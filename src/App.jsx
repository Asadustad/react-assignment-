import Hero from './components/Hero';
import Footer from './components/Footer';

function App() {
  const fetchData = async () => {
    const res = await fetch('http://localhost:5000/api/message');
    const data = await res.json();
    alert(data.message);
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <div className="flex-grow flex items-center justify-center">
        <button onClick={fetchData} className="bg-blue-600 text-white px-4 py-2 rounded">
          Connect to Server
        </button>
      </div>
      <Footer />
    </div>
  );
}

export default App;
