import { FaLinkedin, FaInstagram, FaGithub, FaTwitter } from "react-icons/fa";
import { FiMail } from "react-icons/fi"; 

function Footer() {
  return (
    <div className="py-56"> {/* Add padding for better spacing on smaller screens */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col items-center justify-center">
        <p className="bg-gradient-to-r from-purple-500 via-yellow-400 to-orange-500 text-transparent bg-clip-text text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-center">
          Let's Connect
        </p>
        <div className="mt-4 text-center">
          <p className="text-white text-lg sm:text-xl md:text-2xl">
            Have a project in mind? Let's work together to bring your ideas to life!
          </p>
        </div>
        <div className="mt-6">
        <button
      onClick={() => window.location.href = "mailto:maniharshithveerappagari@gmail.com"}
      className="flex items-center gap-2 px-6 py-3 border border-gray-500 rounded-full text-white text-lg font-medium hover:bg-gray-800 transition"
    >
      <FiMail className="text-xl" />
      Contact Me →
    </button>
        </div>
        <div className="mt-8 flex space-x-6 text-lg text-white">
          <a
            href="www.linkedin.com/in/
veerappagari-mani-harshith-goud-89633a293
"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-600 transition-transform transform hover:scale-110"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://www.instagram.com/maniharshithh__/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-pink-500 transition-transform transform hover:scale-110"
          >
            <FaInstagram />
          </a>
          <a
            href="https://github.com/maniharshith333"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-400 transition-transform transform hover:scale-110"
          >
            <FaGithub />
          </a>
          <a
            href="https://x.com/ManiHarshith11?t=GZ49cwxu-LZgMMz1J7Rzzg&s=09"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-400 transition-transform transform hover:scale-110"
          >
            <FaTwitter />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Footer;