export default function App() {
  return (
    <div className="font-sans text-gray-900">

      {/* Navbar */}
      <nav className="bg-black text-gold p-6 flex justify-between items-center">
      {/* Logo */}
       <img src="/jhb-logo.png"  alt="Logo JHB Coiffure" className="w-24 md:w-32 mb-6 drop-shadow-lg"/>
        <ul className="flex space-x-6">
          <li><a href="#hero" className="hover:text-pink-500">Accueil</a></li>
          <li><a href="#services" className="hover:text-pink-500">Services</a></li>
          <li><a href="#contact" className="hover:text-pink-500">Contact</a></li>
        </ul>
      </nav>

  {/* Hero */}
  <section id="hero" className="h-screen bg-gradient-to-br from-pink-200 via-pink-300 to-pink-400 flex flex-col items-center justify-center text-center px-4" >
    <h1 className="text-2xl font-bold text-pink-500">Jany Hair Beauty</h1>
    <h2 className="text-5xl md:text-6xl font-extrabold text-black drop-shadow-lg mb-4">
        Sublimez vos cheveux avec style  </h2>
    <p className="text-xl md:text-2xl text-gold mb-6">
      Par Jany – <span className="decoration-pink-500 decoration-4">Sublimez vos cheveux avec style </span>
    </p>
    <a href="#contact" className="mt-6 px-8 py-4 bg-pink-500 text-white font-bold rounded-2xl shadow-lg hover:bg-pink-600 hover:scale-105 transform transition-all duration-300">
      Réserver un rendez-vous
    </a>
  </section>

  {/* Services */}

  <section id="services" className="py-16 bg-black text-white text-center">
    <h2 className="text-3xl font-bold text-pink-500">Services</h2>
    <div className="mt-10 grid md:grid-cols-3 gap-8 px-6 md:px-20">
      
      {/* Tresses */}
      <div className="p-6 bg-pink-100 text-black rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center">
        <img src="/tresse.png" alt="Tresses" className="w-240 h-240 mb-12" />
        <h3 className="text-xl font-semibold">Tresses</h3>
        <p className="mt-2">Des tresses modernes et élégantes, adaptées à tous les styles.</p>
      </div>
      
      {/* Tissage */}
      <div className="p-6 bg-pink-100 text-black rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center">
        <img src="/tissage.png" alt="Tissage" className="w-240 h-240 mb-12" />
        <h3 className="text-xl font-semibold">Tissage</h3>
        <p className="mt-2">Tissages de haute qualité pour un look naturel et sophistiqué.</p>
      </div>
      
      {/* Vente de cheveux */}
      <div className="p-6 bg-pink-100 text-black rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center">
        <img src="/cheveux.png" alt="Vente de cheveux" className="w-240 h-240 mb-12" />
        <h3 className="text-xl font-semibold">Vente de cheveux</h3>
        <p className="mt-2">Cheveux de qualité premium pour toutes vos coiffures et créations.</p>
      </div>

    </div>
  </section>

     {/* Contact */}
      <section id="contact" className="py-16 bg-gold text-black text-center">
        <h2 className="text-3xl font-bold text-pink-500">Contact</h2>
        <p className="mt-4">📍 12 Rue des Fleurs, Paris</p>
        <p className="mt-2">📞 06 28 75 29 84</p>
        <p className="mt-2">📧 contact@jhb-coiffure.fr</p>
        <div className="mt-6 flex justify-center gap-6">
          <a href="https://www.instagram.com/" className="text-pink-500 hover:text-pink-700 font-semibold">Instagram</a>
          <a href="https://www.facebook.com/" className="text-pink-500 hover:text-pink-700 font-semibold">Facebook</a>
        </div>
      </section>


  {/* Footer */}
  <footer className="py-6 bg-black text-gold text-center">
    <p>© {new Date().getFullYear()} JHB Coiffure - Tous droits réservés</p>
    <div className="mt-2 flex justify-center gap-6">
      <a href="https://www.instagram.com/" className="text-pink-500 hover:text-pink-700 font-semibold">Instagram</a>
      <a href="https://www.facebook.com/" className="text-pink-500 hover:text-pink-700 font-semibold">Facebook</a>
    </div>
  </footer>
     
    </div>
  );
}