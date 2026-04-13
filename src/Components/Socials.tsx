import { FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";

const Socials = () => {
  return (
    <div className="socials">
      <a href="https://www.instagram.com/etzbeonit/">
        <FaInstagram />
      </a>
      <a href="https://www.facebook.com/whatagoodtaco">
        <FaFacebook />
      </a>
      <a href="https://www.linkedin.com/in/anna-paszkiewicz9/">
        <FaLinkedin />
      </a>
    </div>
  );
};
export default Socials;
