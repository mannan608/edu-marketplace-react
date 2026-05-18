import { Globe, Menu, X, GraduationCap, Sparkles, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-[#1068b2] rounded-2xl  opacity-50 group-hover:opacity-75 transition-opacity">
                
              </div>
              <div className="relative bg-[#1068b2] p-2.5 rounded-2xl">
                <GraduationCap className="w-7 h-7 text-white" />
              </div>
            </div>
            <div>
              <span className="block text-2xl font-bold bg-[#1068b2] bg-clip-text text-transparent">
                 HBD Services
              </span>
              <span className="block text-xs text-gray-500 -mt-1">AI-Powered Discovery</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
               <a href="#counsellors" className="px-4 py-3 text-gray-700 hover:text-[#1068b2] hover:bg-blue-50 rounded-lg transition-all">
                Counsellors
              </a>
              <a href="#courses" className="px-4 py-3 text-gray-700 hover:text-[#1068b2] hover:bg-blue-50 rounded-lg transition-all">
                Courses
              </a>
                <a href="#university" className="px-4 py-3 text-gray-700 hover:text-[#1068b2] hover:bg-blue-50 rounded-lg transition-all">
                University
              </a>
              <a href="#scholarships" className="px-4 py-3 text-gray-700 hover:text-[#1068b2] hover:bg-blue-50 rounded-lg transition-all">
                Scholarships
              </a>
            {/* <a href="#ai-assistant" className="flex items-center gap-1.5 px-4 py-2 text-gray-700 hover:text-[#1068b2] hover:bg-blue-50 rounded-lg transition-all">
              <Sparkles className="w-4 h-4" />
              AI Assistant
            </a> */}
            
          </nav>

          {/* Right Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button className="flex items-center gap-2 px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-all cursor-pointer">
              <Globe className="w-4 h-4" />
              <span className="text-sm">EN</span>
            </button>
            <button className="cursor-pointer relative group px-6 py-2.5 bg-[#1068b2] text-white rounded-lg font-medium overflow-hidden">
              <span className="relative z-10">Get Started Free</span>
             </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-6 border-t border-gray-100 animate-in fade-in slide-in-from-top-5 duration-300">
            <nav className="flex flex-col gap-2">
                <a href="#counsellors" className="px-4 py-3 text-gray-700 hover:text-[#1068b2] hover:bg-blue-50 rounded-lg transition-all">
                Counsellors
              </a>
              <a href="#courses" className="px-4 py-3 text-gray-700 hover:text-[#1068b2] hover:bg-blue-50 rounded-lg transition-all">
                Courses
              </a>
                <a href="#university" className="px-4 py-3 text-gray-700 hover:text-[#1068b2] hover:bg-blue-50 rounded-lg transition-all">
                University
              </a>
              <a href="#scholarships" className="px-4 py-3 text-gray-700 hover:text-[#1068b2] hover:bg-blue-50 rounded-lg transition-all">
                Scholarships
              </a>
              {/* <a href="#ai-assistant" className="flex items-center gap-2 px-4 py-3 text-gray-700 hover:text-[#1068b2] hover:bg-blue-50 rounded-lg transition-all">
                <Sparkles className="w-4 h-4" />
                AI Assistant
              </a> */}
            
              <div className="flex flex-col gap-3 pt-4 mt-4 border-t border-gray-200">
                <button className="px-6 py-3 bg-[#1068b2] text-white rounded-lg font-medium">
                  Get Started Free
                </button>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
