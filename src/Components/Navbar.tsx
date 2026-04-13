import { Link } from "wouter";

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/contact">Contact</Link>
      <Link href="/travels">Travels</Link>
    </nav>
  );
};

export default Navbar;
