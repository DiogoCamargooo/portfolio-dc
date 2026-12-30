import { Analytics } from '@vercel/analytics/react';
import Projects from "./sections/Projects"; 
import Header from "./components/Header";
import Hero from "./sections/Hero";
import AboutContact from "./AboutContact";
import Footer from "./Footer";

function App() {
  return (
    <>
     <Header />
<Hero />
<Projects />
<AboutContact />
<Footer />
<Analytics />
    </>
  );
}

export default App;
