import { Route, Router } from "wouter";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import Socials from "./Components/Socials";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import "./App.css";
import Travels from "./Pages/Travels";
import Post from "./Components/Post";

function App() {
  return (
    <Router base="/travel-blog">
      <Navbar />
      <Socials />
      <Hero />
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/contact" component={Contact} />
      <Route path="/travels" component={Travels} />
      <Route path="/post/:id" component={Post} />
    </Router>
  );
}

export default App;
