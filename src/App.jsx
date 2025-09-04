import Header from "./Header";
import Hero from "./Hero ";
import WhyChooseRupya from "./WhyChooseRupya";
import Services from "./Services";
import About from "./About";
import Contact from "./Contact";
import Footer from "./Footer";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <WhyChooseRupya />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;