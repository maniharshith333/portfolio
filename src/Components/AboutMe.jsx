function AboutMe() {
  return (
    <section className="flex flex-col items-center mt-24 justify-center px-6 md:px-16 lg:px-24 py-16">
      <h2 className="font-bold text-white text-4xl md:text-5xl lg:text-6xl mb-10 text-center md:text-left">
        About Me
      </h2>

      {/* Main Container */}
      <div className="flex flex-col-reverse md:flex-row items-center justify-around w-full max-w-6xl gap-10">
        
        {/* Left - Text Section */}
        <div className=" p-6 md:p-8 lg:p-10 rounded-lg shadow-lg max-w-3xl text-center md:text-left">
          <p className="text-white text-lg md:text-xl lg:text-2xl leading-relaxed">
            Hi, I'm <span className="text-orange-500 font-bold">Mani Harshith</span>, a passionate Web Developer with a strong interest in coding, DSA, and web development.
            Even though I come from an <span className="font-semibold">Electronics and Communication Engineering (ECE)</span> background, my true passion lies in software development.
            I have honed my skills in <span className="font-bold">HTML, CSS, JavaScript, React, and backend technologies</span>, aiming to build efficient and scalable web applications.
            <br /><br />
            I'm constantly learning and exploring new technologies to enhance my skills and transition into the <span className="font-bold">IT industry</span>. Let's connect and build something amazing together! 🚀
          </p>
        </div>

        {/* Right - Image Section */}
        <div className="w-40 h-40 md:w-52 md:h-52 lg:w-64 lg:h-84 flex items-center justify-center overflow-hidden rounded-lg shadow-lg">
          <img
            src="/img.png" 
            className="w-full h-full object-cover"
            alt="Web Developer Illustration"
          />
        </div>

      </div>
    </section>
  );
}

export default AboutMe;





