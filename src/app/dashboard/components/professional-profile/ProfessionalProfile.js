import { Card } from "@/components/ui/card";
import { MapPin, Mail, Phone, Linkedin, Github, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const ProfessionalProfile = () => {
  return (
    <Card className="p-8 flex flex-col items-center text-center bg-gradient-to-br from-[#BDE8F5] via-[#4988C4] to-[#1C4D8D] rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-[#4988C4]">
      <div className="relative mb-6">
        <div className="w-32 h-32 bg-gradient-to-br from-[#1C4D8D] to-[#0F2854] rounded-full ring-4 ring-white shadow-lg flex items-center justify-center text-4xl font-bold text-white">
          RJ
        </div>
      </div>

      <h2 className="text-2xl font-bold mb-1 text-white">
        Rochelle James Jaudian
      </h2>

      <p className="text-sm font-medium text-[#BDE8F5] mb-2">
        Business Programmer/Analyst
      </p>

      <p className="text-xs text-white/80 mb-4">Full Stack Developer</p>

      {/* Achievement Badges */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        <span className="text-xs px-3 py-1 bg-white text-[#1C4D8D] rounded-full font-medium shadow-md">
          🎓 Cum Laude
        </span>
        <span className="text-xs px-3 py-1 bg-white text-[#1C4D8D] rounded-full font-medium shadow-md">
          🏆 Best Thesis
        </span>
        <span className="text-xs px-3 py-1 bg-white text-[#1C4D8D] rounded-full font-medium shadow-md">
          📝 Published
        </span>
      </div>

      <div className="w-full space-y-3 mb-6">
        <div className="flex items-center justify-center text-sm text-white space-x-2">
          <div className="w-6 h-6 flex items-center justify-center bg-white/20 backdrop-blur rounded-full">
            <Mail className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs">jaudianrochelle@gmail.com</span>
        </div>

        <div className="flex items-center justify-center text-sm text-white space-x-2">
          <div className="w-6 h-6 flex items-center justify-center bg-white/20 backdrop-blur rounded-full">
            <Phone className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs">0905 959 2918</span>
        </div>

        <div className="flex items-center justify-center text-sm text-white space-x-2">
          <div className="w-6 h-6 flex items-center justify-center bg-white/20 backdrop-blur rounded-full">
            <MapPin className="w-4 h-4 text-white" />
          </div>
          <span className="text-xs">Iligan City, Philippines</span>
        </div>
      </div>

      {/* Top Skills */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        <span className="text-xs px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[#0F2854] shadow-sm font-medium">
          React.js
        </span>
        <span className="text-xs px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[#0F2854] shadow-sm font-medium">
          Django
        </span>
        <span className="text-xs px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[#0F2854] shadow-sm font-medium">
          RTK Query
        </span>
        <span className="text-xs px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[#0F2854] shadow-sm font-medium">
          PostgreSQL
        </span>
        <span className="text-xs px-3 py-1 bg-white/90 backdrop-blur rounded-full text-[#0F2854] shadow-sm font-medium">
          Docker
        </span>
      </div>

      <div className="w-full h-px bg-white/30 mb-6" />

      {/* Social Links */}
      <div className="flex space-x-3 mb-6">
        <a
          href="https://linkedin.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg hover:scale-110 transition-all duration-300 text-[#1C4D8D]"
        >
          <Linkedin className="w-5 h-5" />
        </a>
        <a
          href="https://github.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg hover:scale-110 transition-all duration-300 text-[#0F2854]"
        >
          <Github className="w-5 h-5" />
        </a>
        <a
          href="#"
          className="w-10 h-10 flex items-center justify-center rounded-full bg-white shadow-md hover:shadow-lg hover:scale-110 transition-all duration-300 text-[#4988C4]"
        >
          <FileText className="w-5 h-5" />
        </a>
      </div>

      <Button className="w-full bg-[#0F2854] hover:bg-[#1C4D8D] text-white py-3 rounded-lg transition-all duration-300 font-medium shadow-md hover:shadow-lg">
        Get in Touch
      </Button>
    </Card>
  );
};

export default ProfessionalProfile;
