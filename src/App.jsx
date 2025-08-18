import NavBar from "./components/NavBar";
import Hero from "./components/Hero";
import About from "./components/About";
import Technologies from "./components/Technologies";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import backgroundImage from "./assets/coolbackgrounds-fractalize-ranger_made.png";

const App = () => {

  return (
    <div className="overflow-x-hidden text-neutral-300 antialiased selection:bg-teal-600 selection:text-yellow-800">
      {/* Background with image for hero section */}
      <div className="fixed top-0 -z-10 h-full w-full">
        <div
          className="absolute top-0 z-[-2] h-screen w-screen bg-neutral-950"
          style={{
            backgroundImage: `url(${backgroundImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundRepeat: 'no-repeat'
          }}
        >
          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-gradient-to-b from-neutral-950/70 via-neutral-950/80 to-neutral-950 opacity-80"></div>
        </div>
      </div>
      <div className="container mx-auto px-8">
        <NavBar />
        <Hero />
        <About />
        <Technologies />
        <Experience />
        <Contact />
      </div>
    </div>
  )
}

export default App;