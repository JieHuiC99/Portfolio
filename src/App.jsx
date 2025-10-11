import { motion } from "framer-motion";

export default function App() {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-[#1C1C1C] via-[#2A2A2A] to-[#101010] text-gray-100 font-sans flex flex-col">
      {/* Fixed Navigation */}
      <nav className="bg-[#2A2A2A]/80 backdrop-blur-md text-white flex justify-center gap-6 py-3 shadow z-20 sticky top-0 border-b border-[#385E75]/40">
        <a href="#about" className="hover:text-[#385E75] transition">About</a>
        <a href="#projects" className="hover:text-[#385E75] transition">Projects</a>
        <a href="#skills" className="hover:text-[#385E75] transition">Skills</a>
        <a href="#highlights" className="hover:text-[#385E75] transition">Highlights</a>
        <a href="#contact" className="hover:text-[#385E75] transition">Contact</a>
      </nav>

      {/* Main Content */}
      <main>
        {/* Header */}
        <header className="bg-gradient-to-r from-[#385E75] to-[#2A2A2A] text-white py-16 text-center shadow-lg">
          <div className="flex justify-center items-center gap-20">
            <div>
              <motion.h1
                className="text-5xl font-extrabold tracking-wide drop-shadow-lg"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                whileHover={{
                  scale: 1.1,
                  textShadow: "0px 0px 20px rgba(56, 94, 117, 0.9)"
                }}
              >
                Chen Jie Hui
              </motion.h1>
              <p className="mt-3 text-xl text-[#A8C7D9]">
                Aspiring Front-End Engineer | Internship Seeker
              </p>
            </div>
            <div>
              <motion.img
              src="/images/Profile.png"
              alt="Profile"
              className="w-48 h-48 rounded-full object-cover border-4 border-[#5FA8D3] shadow-lg"
              whileHover={{
                scale: 1.1,
                boxShadow: "0 0 25px rgba(95,168,211,0.6)",
              }}
              transition={{ duration: 0.3 }}
            />
            </div>
          </div>
        </header>

    <div className="mx-16">
            {/* About Section */}
                <section id="about" className="p-6 mt-10 mb-5">
                  <h2 className="text-3xl font-semibold border-b-2 border-[#385E75] pb-2">About Me</h2>
                  <p className="mt-4 leading-relaxed text-gray-300">
                 Second-year Computer Science student with leadership experience in university organizations and a strong passion for front-end development. Eager to apply technical and collaborative skills through an internship opportunity in a professional environment. </p>
                </section>
{/* Projects Section */}
<section id="projects" className="px-8 py-10">
  <h2 className="text-3xl font-semibold border-b-2 border-[#385E75] pb-3 mb-6">
    Projects
  </h2>

  <div className="flex space-x-8 overflow-x-auto pb-6 scrollbar-thin scrollbar-thumb-[#385E75]/50 scrollbar-track-[#1C1C1C]/20">
    
    {/* Project 1 */}
    <motion.div
      className="flex-shrink-0 w-[25rem] bg-[#2A2A2A] p-6 rounded-2xl shadow-md border border-[#385E75]/40 
                 hover:shadow-[0_0_25px_rgba(56,94,117,0.6)] hover:border-[#5FA8D3] 
                 transition-all duration-300 ease-out flex flex-col"
      whileHover={{ scale: 1.05 }}
    >
      <h3 className="text-2xl font-bold text-[#A8C7D9] mb-2">
        NutriCycle: Food Donation Prototype
      </h3>
      <img
        src="/images/NutriCycle.png"
        alt="NutriCycle Prototype"
        className="w-full h-56 object-cover rounded-lg my-4 border border-[#385E75]/30"
      />
      <p className="text-gray-300 leading-relaxed mb-4">
        Designed and implemented a Scala OOP-based food donation system using FXML for the interface, enabling meal tracking, rewards, and reports aligned with SDG 2: Zero Hunger.
      </p>
      <a
        href="https://github.com/JieHuiC99/OOP-Scala-Final-Project"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#5FA8D3] hover:text-[#A8C7D9] font-medium transition self-start"
      >
        🔗 View on GitHub
      </a>
    </motion.div>

    {/* Project 2 */}
    <motion.div
      className="flex-shrink-0 w-[25rem] bg-[#2A2A2A] p-6 rounded-2xl shadow-md border border-[#385E75]/40 
                 hover:shadow-[0_0_25px_rgba(56,94,117,0.6)] hover:border-[#5FA8D3] 
                 transition-all duration-300 ease-out flex flex-col"
      whileHover={{ scale: 1.05 }}
    >
      <h3 className="text-2xl font-bold text-[#A8C7D9] mb-2">
        TopCruit: Talent Acquisition Website
      </h3>
      <img
        src="/images/TopCruit.png"
        alt="TopCruit Project"
        className="w-full h-56 object-cover rounded-lg my-4 border border-[#385E75]/30"
      />
      <p className="text-gray-300 leading-relaxed mb-4">
        Developed the frontend using HTML, CSS, and JavaScript, with a Node.js and JSON-based backend for user authentication.
      </p>
      <a
        href="https://github.com/JieHuiC99/TopCruit"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#5FA8D3] hover:text-[#A8C7D9] font-medium transition self-start"
      >
        🔗 View on GitHub
      </a>
    </motion.div>

    {/* Project 3 */}
    <motion.div
      className="flex-shrink-0 w-[25rem] bg-[#2A2A2A] p-6 rounded-2xl shadow-md border border-[#385E75]/40 
                 hover:shadow-[0_0_25px_rgba(56,94,117,0.6)] hover:border-[#5FA8D3] 
                 transition-all duration-300 ease-out flex flex-col"
      whileHover={{ scale: 1.05 }}
    >
      <h3 className="text-2xl font-bold text-[#A8C7D9] mb-2">
        Bird-Themed Electron Timer App
      </h3>
      <img
        src="/images/Timer.png"
        alt="Bird-Themed Timer App"
        className="w-full h-56 object-cover rounded-lg my-4 border border-[#385E75]/30"
      />
      <p className="text-gray-300 leading-relaxed mb-4">
        Developed a bird-themed timer desktop app using Electron, Node.js, HTML, CSS, and JSON for state management.
      </p>
      <a
        href="https://github.com/JieHuiC99/Bird-Themed-Timer"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#5FA8D3] hover:text-[#A8C7D9] font-medium transition self-start"
      >
        🔗 View on GitHub
      </a>
    </motion.div>

    {/* Project 4 */}
    <motion.div
      className="flex-shrink-0 w-[25rem] bg-[#2A2A2A] p-6 rounded-2xl shadow-md border border-[#385E75]/40 
                 hover:shadow-[0_0_25px_rgba(56,94,117,0.6)] hover:border-[#5FA8D3] 
                 transition-all duration-300 ease-out flex flex-col"
      whileHover={{ scale: 1.05 }}
    >
      <h3 className="text-2xl font-bold text-[#A8C7D9] mb-2">
        CTTech: Tech E-Commerce Website
      </h3>
      <img
        src="/images/CTTech.png"
        alt="CTTech E-Commerce"
        className="w-full h-56 object-cover rounded-lg my-4 border border-[#385E75]/30"
      />
      <p className="text-gray-300 leading-relaxed mb-4">
        Built a responsive homepage for a tech accessories e-commerce site using HTML, CSS, and JavaScript.
      </p>
      <a
        href="https://github.com/JieHuiC99/CTTech-E-Commerce-Website"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#5FA8D3] hover:text-[#A8C7D9] font-medium transition self-start"
      >
        🔗 View on GitHub
      </a>
    </motion.div>

    {/* Project 5 */}
    <motion.div
      className="flex-shrink-0 w-[25rem] bg-[#2A2A2A] p-6 rounded-2xl shadow-md border border-[#385E75]/40 
                 hover:shadow-[0_0_25px_rgba(56,94,117,0.6)] hover:border-[#5FA8D3] 
                 transition-all duration-300 ease-out flex flex-col"
      whileHover={{ scale: 1.05 }}
    >
      <h3 className="text-2xl font-bold text-[#A8C7D9] mb-2">
        EduHub: Classroom Management System
      </h3>
      <img
        src="/images/EduHub.png"
        alt="EduHub Project"
        className="w-full h-56 object-cover rounded-lg my-4 border border-[#385E75]/30"
      />
      <p className="text-gray-300 leading-relaxed mb-4">
        Created a classroom management system for attendance and timetables using Python with a responsive web interface.
      </p>
      <a
        href="https://github.com/JieHuiC99/EduHub-Classroom-Management-System"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#5FA8D3] hover:text-[#A8C7D9] font-medium transition self-start"
      >
        🔗 View on GitHub
      </a>
    </motion.div>

    {/* Project 6 */}
    <motion.div
      className="flex-shrink-0 w-[25rem] bg-[#2A2A2A] p-6 rounded-2xl shadow-md border border-[#385E75]/40 
                 hover:shadow-[0_0_25px_rgba(56,94,117,0.6)] hover:border-[#5FA8D3] 
                 transition-all duration-300 ease-out flex flex-col"
      whileHover={{ scale: 1.05 }}
    >
      <h3 className="text-2xl font-bold text-[#A8C7D9] mb-2">
        Pokémon Ga Ole: Console Battle Game
      </h3>
      <img
        src="/images/Pokemon.png"
        alt="Pokémon Console Game"
        className="w-full h-56 object-cover rounded-lg my-4 border border-[#385E75]/30"
      />
      <p className="text-gray-300 leading-relaxed mb-4">
        Developed a console-based Pokémon battle game using Java and OOP principles, implementing Pokémon classes, abilities, and combat logic.
      </p>
      <a
        href="https://github.com/JieHuiC99/Pokemon-Ga-Ole"
        target="_blank"
        rel="noopener noreferrer"
        className="text-[#5FA8D3] hover:text-[#A8C7D9] font-medium transition self-start"
      >
        🔗 View on GitHub
      </a>
    </motion.div>
  </div>
</section>



<section id="skills" className="p-8 rounded-2xl mt-10 mb-10 shadow-inner">
  <h2 className="text-3xl font-semibold border-b-2 border-[#385E75] pb-3">
    Skill Experience
  </h2>

  <ul className="grid grid-cols-2 sm:grid-cols-3 gap-6 mt-6 text-lg text-[#A8C7D9]">
    {[
      "Node.js",
      "React.js",
      "JavaScript",
      "HTML",
      "Tailwind CSS",
      "GitHub",
      "Figma",
      "Python",
      "Java"
    ].map((skill, index) => (
      <motion.li
        key={index}
        className="flex items-center justify-center bg-[#2A2A2A] rounded-xl py-4 shadow-md font-bold border border-[#385E75]/40 
                   hover:border-[#385E75] hover:shadow-[#385E75]/40 transition cursor-default select-none"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{
          scale: 1.08,
          boxShadow: "0 0 20px rgba(56, 94, 117, 0.4)",
          transition: { duration: 0.2 }
        }}
      >
        {skill}
      </motion.li>
    ))}
  </ul>
</section>



        {/* Resume Highlights Section */}
        <section id="highlights" className="p-6">
          <h2 className="text-3xl font-semibold border-b-2 border-[#385E75] pb-2">
            Resume Highlights
          </h2>

          <div className="flex overflow-x-auto gap-6 mt-6 pb-4 scroll-smooth snap-x snap-mandatory scrollbar-thin scrollbar-thumb-[#385E75]/50 scrollbar-track-[#1C1C1C]">
            
            {/* Highlight 1 */}
            <motion.div
              className="snap-center min-w-[340px] md:min-w-[400px] bg-[#2A2A2A] rounded-2xl border border-[#385E75]/40 shadow-lg hover:shadow-[#385E75]/50 transition transform hover:scale-105 flex flex-col"
              whileHover={{ scale: 1.05 }}
            >
              <div className="px-5 pt-5 pb-2">
                <h3 className="text-2xl font-bold text-[#A8C7D9]">Secretary – Sunway Tech Club</h3>
                <p className="text-lg text-gray-400">Oct 2024 – Present</p>
              </div>

              <div className="px-5">
                <img
                  src="/images/STC_Secretary.png"
                  alt="Sunway Tech Club Event"
                  className="w-full h-60 object-cover my-3 rounded-lg border border-[#385E75]/40"
                />
              </div>

              <div className="px-5 pb-5">
                <p className="text-gray-300 leading-relaxed">
                  Managed communications with industry partners, handled logistics, and coordinated event proposals with Student LIFE and advisors.
                </p>
              </div>
            </motion.div>

            {/* Highlight 2 */}
            <motion.div
              className="snap-center min-w-[340px] md:min-w-[400px] bg-[#2A2A2A] rounded-2xl border border-[#385E75]/40 shadow-lg hover:shadow-[#385E75]/50 transition transform hover:scale-105 flex flex-col"
              whileHover={{ scale: 1.05 }}
            >
              <div className="px-5 pt-5 pb-2">
                <h3 className="text-2xl font-bold text-[#A8C7D9]">Beijing Mobility Programme</h3>
                <p className="text-lg text-gray-400">Aug – Sep 2025 · Beijing, China</p>
              </div>

              <div className="px-5">
                <img
                  src="/images/NCUT.jpeg"
                  alt="Beijing Mobility Programme"
                  className="w-full h-60 object-cover my-3 rounded-lg border border-[#385E75]/40"
                />
              </div>

              <div className="px-5 pb-5">
                <p className="text-gray-300 leading-relaxed">
                  Completed 80 hours of lectures and labs in Database Fundamentals and Machine Learning. 
                  Visited Ant Group and iFLYTEK for industry exposure.
                </p>
              </div>
            </motion.div>
            

            {/* Highlight 3 */}
            <motion.div
              className="snap-center min-w-[340px] md:min-w-[400px] bg-[#2A2A2A] rounded-2xl border border-[#385E75]/40 shadow-lg hover:shadow-[#385E75]/50 transition transform hover:scale-105 flex flex-col"
              whileHover={{ scale: 1.05 }}
            >
              <div className="px-5 pt-5 pb-2">
                <h3 className="text-2xl font-bold text-[#A8C7D9]">External Relations Executive – Student Council</h3>
                <p className="text-lg text-gray-400">Sep 2024 – Aug 2025</p>
              </div>

              <div className="px-5">
                <img
                  src="/images/SUSC.jpeg"
                  alt="Student Council Event"
                  className="w-full h-60 object-cover my-3 rounded-lg border border-[#385E75]/40"
                />
              </div>

              <div className="px-5 pb-5">
                <p className="text-gray-300 leading-relaxed">
                  Secured sponsors and vendors for <em>Battle of the Brains</em> and <em>Sunway Global Fair</em>. 
                  Led <em>Rumah Terbuka Sunway</em> and supported vendor operations at <em>SunFest</em>.
                </p>
              </div>
            </motion.div>

            {/* Highlight 4 */}
            <motion.div
              className="snap-center min-w-[340px] md:min-w-[400px] bg-[#2A2A2A] rounded-2xl border border-[#385E75]/40 shadow-lg hover:shadow-[#385E75]/50 transition transform hover:scale-105 flex flex-col"
              whileHover={{ scale: 1.05 }}
            >
              <div className="px-5 pt-5 pb-2">
                <h3 className="text-2xl font-bold text-[#A8C7D9]">Mentee – Code; Without Barriers</h3>
                <p className="text-lg text-gray-400">Aug – Sep 2025</p>
              </div>

              <div className="px-5">
                <img
                  src="/images/CodeWithoutBarriers.png"
                  alt="Code Without Barriers Mentorship"
                  className="w-full h-60 object-cover my-3 rounded-lg border border-[#385E75]/40"
                />
              </div>

              <div className="px-5 pb-5">
                <p className="text-gray-300 leading-relaxed">
                  Attended mentorship sessions and career workshops by Microsoft professionals, 
                  focusing on diversity and growth in the tech industry.
                </p>
              </div>
            </motion.div>

            {/* Highlight 5 */}
            <motion.div
              className="snap-center min-w-[340px] md:min-w-[400px] bg-[#2A2A2A] rounded-2xl border border-[#385E75]/40 shadow-lg hover:shadow-[#385E75]/50 transition transform hover:scale-105 flex flex-col"
              whileHover={{ scale: 1.05 }}
            >
              <div className="px-5 pt-5 pb-2">
                <h3 className="text-2xl font-bold text-[#A8C7D9]">Winner – SustHack Hackathon</h3>
                <p className="text-lg text-gray-400">Apr 2025</p>
              </div>

              <div className="px-5">
                <img
                  src="/images/SustHack Winner.png"
                  alt="SustHack Hackathon"
                  className="w-full h-60 object-cover my-3 rounded-lg border border-[#385E75]/40"
                />
              </div>

              <div className="px-5 pb-5">
                <p className="text-gray-300 leading-relaxed">
                  Developed <em>EcoHome</em>, a solar-powered net-zero housing solution aligned with SDG 7. 
                  Collaborated on pitching and industry engagement with Singapore Polytechnic.
                </p>
              </div>
            </motion.div>
          
          </div>
        </section>



                {/* Contact Section */}
        <section
          id="contact"
          className="p-10 mt-10 rounded-2xl shadow-inner text-center"
        >
          <h2 className="text-3xl font-semibold border-b-2 border-[#385E75] inline-block pb-2">
            Contact
          </h2>

          <div className="mt-6 space-y-4 text-lg text-[#D9E6ED]">
            <p className="flex items-center justify-center gap-3">
              <span className="font-medium text-[#A8C7D9]">Email:</span>
              <a
                href="mailto:chenjiehui99@email.com"
                className="text-[#385E75] hover:text-[#A8C7D9] transition font-light"
              >
                chenjiehui99@email.com
              </a>
            </p>

            <p className="flex items-center justify-center gap-3">
              <span className="font-medium text-[#A8C7D9]">LinkedIn:</span>
              <a
                href="https://www.linkedin.com/in/jie-hui-chen-8b51132b0/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#385E75] hover:text-[#A8C7D9] transition font-light"
              >
                linkedin.com/in/jie-hui-chen-8b51132b0
              </a>
            </p>

            <p className="flex items-center justify-center gap-3">
              <span className="font-medium text-[#A8C7D9]">GitHub:</span>
              <a
                href="https://github.com/JieHuiC99"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#385E75] hover:text-[#A8C7D9] transition font-light"
              >
                github.com/JieHuiC99
              </a>
            </p>
          </div>

          <p className="mt-8 mb-16 text-gray-400 text-lg">
            Open to internship — feel free to reach out.
          </p>
        </section>
      </div>
  </main>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-[#2A2A2A] to-[#385E75] text-center py-4 text-[#A8C7D9] shadow-inner border-t border-[#385E75]/40">
        <p>© 2025 Chen Jie Hui</p>
      </footer>
    </div>
  );
}
