import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ProfessionalDetails = () => {
  const skills = {
    frontend: [
      "React.js",
      "Redux Toolkit",
      "RTK Query",
      "Material UI (MUI)",
      "HTML5",
      "CSS3",
      "Bootstrap",
      "ShadCN",
    ],
    backend: [
      "Django",
      "Django REST Framework",
      "Python",
      "RESTful API Design",
    ],
    database: ["PostgreSQL", "MySQL", "Navicat", "SQL Query Optimization"],
    devops: ["Docker", "Linux (Ubuntu)", "Git", "VMware", "GitHub"],
    networking: [
      "pfSense",
      "OpenVPN",
      "Firewall Configuration",
      "Robustel Routers",
      "Remote Access Setup",
    ],
    other: ["JavaScript", "C/C++", "PHP", "VS Code", "Thunder Client"],
  };

  return (
    <Card className="p-6 sm:col-span-1 md:col-span-2 bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-300 border border-[#BDE8F5]">
      <Tabs defaultValue="about" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-[#BDE8F5]/30">
          <TabsTrigger
            value="about"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#1C4D8D] data-[state=active]:to-[#4988C4] data-[state=active]:text-white"
          >
            About
          </TabsTrigger>
          <TabsTrigger
            value="resume"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#1C4D8D] data-[state=active]:to-[#4988C4] data-[state=active]:text-white"
          >
            Resume
          </TabsTrigger>
          <TabsTrigger
            value="skills"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#1C4D8D] data-[state=active]:to-[#4988C4] data-[state=active]:text-white"
          >
            Skills
          </TabsTrigger>
          <TabsTrigger
            value="publications"
            className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-[#1C4D8D] data-[state=active]:to-[#4988C4] data-[state=active]:text-white"
          >
            Publications
          </TabsTrigger>
        </TabsList>

        <TabsContent value="about" className="mt-6">
          <div className="space-y-4">
            <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#1C4D8D] to-[#4988C4] bg-clip-text text-transparent">
              About Me
            </h2>
            <p className="text-gray-600 leading-relaxed">
              I'm a Full Stack Developer and Business Programmer/Analyst with 1
              year of professional experience at Iligan Light and Power Inc. I
              specialize in building enterprise-level web applications using
              React.js, Django REST Framework, and PostgreSQL.
            </p>
            <p className="text-gray-600 leading-relaxed">
              As a Cum Laude graduate from MSU-IIT with a BS in Computer
              Applications (Major in Embedded Systems), I earned the Best Thesis
              Award and published my research in Springer's NiDS 2024
              conference. My thesis developed an AI-powered reverse vending
              machine with image-based detection for sustainable waste
              management.
            </p>
            <p className="text-gray-600 leading-relaxed">
              I'm passionate about full-stack system development, backend
              engineering, and creating technology-driven solutions for
              real-world problems. I learn fast when I can visualize concepts,
              and I thrive on building systems from requirements analysis
              through production deployment.
            </p>
          </div>
        </TabsContent>

        <TabsContent value="resume" className="mt-6">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold bg-gradient-to-r from-[#1C4D8D] to-[#4988C4] bg-clip-text text-transparent">
              Resume
            </h2>

            {/* Experience Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Experience
              </h3>
              <div className="space-y-4">
                <div className="border-l-4 border-[#4988C4] pl-4 bg-gradient-to-r from-[#BDE8F5]/30 to-[#4988C4]/10 p-4 rounded-r-lg">
                  <p className="font-medium text-gray-900">
                    Business Programmer/Analyst
                  </p>
                  <p className="text-sm text-[#1C4D8D] font-medium">
                    Iligan Light and Power Inc. • October 2023 - Present
                  </p>
                  <p className="text-xs text-gray-400 mb-2">
                    Iligan City, Philippines
                  </p>
                  <ul className="text-sm text-gray-600 mt-2 space-y-1">
                    <li>
                      • Designed and deployed full-stack web applications for
                      multiple business units
                    </li>
                    <li>
                      • Built enterprise systems: Medical System, Load
                      Forecasting, Request Management
                    </li>
                    <li>
                      • Implemented responsive frontends with React and scalable
                      backend APIs with Django
                    </li>
                    <li>
                      • Configured pfSense firewall and OpenVPN for secure
                      remote access
                    </li>
                    <li>
                      • Managed production deployment and environment
                      configuration
                    </li>
                  </ul>
                </div>

                <div className="border-l-4 border-gray-300 pl-4 bg-gray-50 p-4 rounded-r-lg">
                  <p className="font-medium text-gray-900">
                    On-the-job Training
                  </p>
                  <p className="text-sm text-gray-600">
                    MZAN Logistics and Distribution Inc. • February 2023 - July
                    2023
                  </p>
                  <p className="text-xs text-gray-400 mb-2">
                    Cagayan de Oro City, Philippines
                  </p>
                  <ul className="text-sm text-gray-600 mt-2 space-y-1">
                    <li>
                      • Created trip tickets and monitored logistics operations
                    </li>
                    <li>
                      • Processed orders in SAP system, improving operational
                      efficiency
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Education Section */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                Education
              </h3>
              <div className="border-l-4 border-[#4988C4] pl-4 bg-gradient-to-r from-[#BDE8F5]/30 to-[#4988C4]/10 p-4 rounded-r-lg">
                <p className="font-medium text-gray-900">
                  BS Computer Applications, Major in Embedded Systems
                </p>
                <p className="text-sm text-[#1C4D8D] font-medium">
                  Mindanao State University - Iligan Institute of Technology
                </p>
                <p className="text-xs text-gray-400 mb-2">
                  2019 - 2023 • Iligan City, Philippines
                </p>
                <div className="mt-2 space-y-1">
                  <p className="text-sm text-[#0F2854] font-medium">
                    🎓 Cum Laude Graduate
                  </p>
                  <p className="text-sm text-[#4988C4] font-medium">
                    🏆 Best Thesis Award
                  </p>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="skills" className="mt-6">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Skills
            </h2>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Frontend Development
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.frontend.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-blue-100 to-cyan-100 text-blue-700 rounded-lg text-sm font-medium hover:shadow-md transition-shadow"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Backend Development
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.backend.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 text-green-700 rounded-lg text-sm font-medium hover:shadow-md transition-shadow"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Database & Tools
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.database.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 text-purple-700 rounded-lg text-sm font-medium hover:shadow-md transition-shadow"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                DevOps & Deployment
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.devops.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-orange-100 to-amber-100 text-orange-700 rounded-lg text-sm font-medium hover:shadow-md transition-shadow"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Networking & Security
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.networking.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-red-100 to-rose-100 text-red-700 rounded-lg text-sm font-medium hover:shadow-md transition-shadow"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-gray-700 mb-3">
                Other Technologies
              </h3>
              <div className="flex flex-wrap gap-2">
                {skills.other.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2 bg-gradient-to-r from-gray-100 to-slate-100 text-gray-700 rounded-lg text-sm font-medium hover:shadow-md transition-shadow"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="publications" className="mt-6">
          <div className="space-y-6">
            <h2 className="text-2xl font-semibold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Publications
            </h2>

            <div className="border-2 border-purple-200 rounded-xl p-5 hover:shadow-lg transition bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
              <p className="text-sm text-purple-600 font-semibold">
                Springer Nature • NiDS 2024 Conference
              </p>

              <h3 className="text-lg font-semibold text-gray-900 mt-2">
                Development of RIDS-RVM: A Reverse Vending Machine with
                Integrated Points System and Image-Based Detection and
                Segregation for Plastic Bottles and Aluminum Cans
              </h3>

              <p className="text-sm text-gray-600 mt-3">
                Published in{" "}
                <span className="font-medium">
                  Novel and Intelligent Digital Systems: Proceedings of the 4th
                  International Conference (NiDS 2024)
                </span>
                . This research focuses on{" "}
                <span className="font-medium">
                  embedded systems, AI image processing, and IoT applications
                </span>
                , presenting an innovative solution for sustainable waste
                management and environmental conservation.
              </p>

              <div className="mt-4 p-3 bg-white/70 backdrop-blur rounded-lg border border-purple-100">
                <p className="text-xs text-gray-500 mb-2 font-medium">
                  Key Achievements:
                </p>
                <div className="flex flex-wrap gap-2">
                  <span className="text-xs px-3 py-1 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-full shadow-sm">
                    🏆 Best Thesis Award
                  </span>
                  <span className="text-xs px-3 py-1 bg-gradient-to-r from-green-400 to-emerald-500 text-white rounded-full shadow-sm">
                    📚 Springer Publication
                  </span>
                  <span className="text-xs px-3 py-1 bg-gradient-to-r from-blue-400 to-cyan-500 text-white rounded-full shadow-sm">
                    🤖 AI & Image Processing
                  </span>
                  <span className="text-xs px-3 py-1 bg-gradient-to-r from-purple-400 to-pink-500 text-white rounded-full shadow-sm">
                    ♻️ Sustainability Focus
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 mt-4">
                <a
                  href="https://link.springer.com/chapter/10.1007/978-3-031-73344-4_8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-medium text-purple-600 hover:text-purple-700 hover:underline flex items-center gap-1"
                >
                  View on Springer →
                </a>
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </Card>
  );
};

export default ProfessionalDetails;
