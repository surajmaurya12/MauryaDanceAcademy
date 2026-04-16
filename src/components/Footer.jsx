import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";

export default function Footer() {
  return (
    <footer
      className="text-white text-center py-8 px-4"
      style={{ backgroundColor: "#0065b3" }}
    >
      {/* Brand / Logo */}
      <h2 className="text-4xl font-bold tracking-wider">Maurya Star Academy</h2>
      <p className="mt-2 text-gray-300">
        Move with Passion, Dance with Purpose
      </p>

      {/* Social Links */}
      <div className="flex justify-center space-x-6 mt-4">
        <a
          href="#"
          className="text-gray-300 hover:text-pink-500 transition duration-300 text-xl"
        >
          <FaFacebookF />
        </a>
        <a
          href="#"
          className="text-gray-300 hover:text-pink-500 transition duration-300 text-xl"
        >
          <FaInstagram />
        </a>
        <a
          href="#"
          className="text-gray-300 hover:text-pink-500 transition duration-300 text-xl"
        >
          <FaYoutube />
        </a>
      </div>

      {/* Divider Line */}
      <div className="border-t border-gray-200 mt-6 pt-4">
        <p className="text-sm text-gray-300">
          &copy; {new Date().getFullYear()} Maurya Star Academy. All rights
          reserved.
        </p>
      </div>
    </footer>
  );
}
