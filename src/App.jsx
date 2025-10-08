import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import PetGrid from './components/PetGrid';
import About from './components/About';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main>
        <section id="home">
          <Hero />
        </section>
        <section id="pets">
          <PetGrid />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="contact">
          <ContactForm />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
