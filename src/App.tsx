import Header from "./components/Header";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Venue from "./components/Venue";
import Gallery from "./components/Gallery";
import RSVP from "./components/RSVP";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Story />
        <Venue />
        <Gallery />
        <RSVP />
      </main>
      <Footer />
    </>
  );
}
