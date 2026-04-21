import { FaLinkedin, FaInstagram, FaGithub, FaTwitter } from "react-icons/fa";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const words = ["Full Stack Developer", "Web Developer"];

function Body() {
  const [textIndex, setTextIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTextIndex((prevIndex) => (prevIndex === 0 ? 1 : 0));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <div className="flex flex-col-reverse lg:flex-row items-center justify-around mt-20 lg:mt-56">
        {/* Left Section - Text & Social Icons */}
        <div className="text-center lg:text-left">
          <p className="text-white text-lg md:text-xl lg:text-2xl">I'm</p>
          <p className="text-orange-400 font-bold text-3xl md:text-5xl lg:text-7xl">Mani Harshith</p>

          {/* Animated Title Text */}
          <div className="flex space-x-1 justify-center lg:justify-start mt-2">
            {words[textIndex].split("").map((letter, index) => (
              <motion.span
                key={letter + index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.3 }}
                className="text-gray-200 text-sm md:text-base lg:text-lg font-semibold"
              >
                {letter}
              </motion.span>
            ))}
          </div>

          {/* Social Media Icons */}
          <div className="flex justify-center lg:justify-start space-x-6 text-lg mt-4 text-white">
            <a
              href="https://www.linkedin.com/in/veerappagari-mani-harshith-goud-89633a293"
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

        {/* Right Section - Image */}
        <div className="mb-10 lg:mb-0">
        <div className="profilepm rounded-full overflow-hidden w-32 h-32 sm:w-40 sm:h-40 md:w-52 md:h-52 lg:w-64 lg:h-64 p-2">
  <img src="me.png" className="w-full h-full object-contain" alt="Profile" />
</div>

        </div>
      </div>
    </>
  );
}

export default Body;
