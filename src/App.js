export default function App() {
  return (
    <div className="font-sans text-gray-900">

      {/* Navbar */}
      <nav className="bg-black text-gold p-6 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-pink-500">JHB Coiffure</h1>
        <ul className="flex space-x-6">
          <li><a href="#hero" className="hover:text-pink-500">Accueil</a></li>
          <li><a href="#services" className="hover:text-pink-500">Services</a></li>
          <li><a href="#contact" className="hover:text-pink-500">Contact</a></li>
        </ul>
      </nav>


  <section id="services" className="py-16 bg-black text-white text-center">
    <h2 className="text-3xl font-bold text-pink-500">Nos Services</h2>
    <div className="mt-10 grid md:grid-cols-3 gap-8 px-6 md:px-20">
      <div className="p-6 bg-pink-100 text-black rounded-2xl shadow hover:shadow-lg transition">
        <h3 className="text-xl font-semibold">Tresses</h3>
        <p className="mt-2">Des tresses modernes et élégantes, adaptées à tous les styles.</p>
      </div>
      <div className="p-6 bg-pink-100 text-black rounded-2xl shadow hover:shadow-lg transition">
        <h3 className="text-xl font-semibold">Tissage</h3>
        <p className="mt-2">Tissages de haute qualité pour un look naturel et sophistiqué.</p>
      </div>
      <div className="p-6 bg-pink-100 text-black rounded-2xl shadow hover:shadow-lg transition">
        <h3 className="text-xl font-semibold">Vente de cheveux</h3>
        <p className="mt-2">Cheveux de qualité premium pour toutes vos coiffures et créations.</p>
      </div>
    </div>
  </section>



     
    </div>
  );
}