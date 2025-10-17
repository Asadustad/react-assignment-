function Hero() {
  return (
    <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <h1 className="text-5xl font-bold mb-4">Welcome to Our eCommerce Store</h1>
      <p className="text-xl mb-6">Find the best products at unbeatable prices.</p>
      <button className="bg-white text-blue-600 font-semibold px-6 py-2 rounded hover:bg-gray-200 transition">
        Shop Now
      </button>
    </section>
  );
}
export default Hero;
