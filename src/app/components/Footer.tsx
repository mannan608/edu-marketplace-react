import { GraduationCap, Facebook, Twitter, Instagram, Linkedin, Youtube, Mail, Phone, MapPin, Send, ArrowRight, Sparkles } from 'lucide-react';

export function Footer() {
  const footerLinks = {
    'For Students': [
      'Find Courses',
      'Universities',
      'Scholarships',
      'Application Guide',
      'Visa Information',
      'Student Stories',
    ],
    'For Universities': [
      'Partner With Us',
      'Advertise Courses',
      'Recruitment Solutions',
      'Analytics Dashboard',
    ],
    'Resources': [
      'Blog',
      'Study Guides',
      'Country Guides',
      'Career Advice',
      'FAQ',
      'Webinars',
    ],
    'Company': [
      'About Us',
      'Contact',
      'Careers',
      'Press',
      'Privacy Policy',
      'Terms of Service',
    ],
  };

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-slate-900 to-gray-900 text-gray-300 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:48px_48px]"></div>

      {/* Main Footer */}
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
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
            <p className="text-gray-400 mb-8 leading-relaxed">
              Empowering students worldwide to discover and pursue their academic dreams with cutting-edge AI technology and comprehensive university information.
            </p>
            <div className="flex gap-3">
              {[
                { Icon: Facebook, color: 'hover:bg-blue-600' },
                { Icon: Twitter, color: 'hover:bg-sky-500' },
                { Icon: Instagram, color: 'hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600' },
                { Icon: Linkedin, color: 'hover:bg-blue-700' },
                { Icon: Youtube, color: 'hover:bg-red-600' },
              ].map(({ Icon, color }, index) => (
                <a
                  key={index}
                  href="#"
                  className={`w-11 h-11 bg-gray-800/50 backdrop-blur-sm rounded-xl flex items-center justify-center ${color} border border-gray-700 hover:border-transparent transition-all hover:scale-110`}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-bold mb-6 text-lg">{category}</h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-gray-400 hover:text-white hover:translate-x-1 inline-block transition-all group">
                      <span className="flex items-center gap-2">
                        {link}
                        <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        {/* <div className="mb-16 p-10 bg-gradient-to-br from-blue-600/10 via-purple-600/10 to-pink-600/10 backdrop-blur-sm rounded-3xl border border-gray-700/50">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <h3 className="text-white font-bold text-2xl">Stay Updated</h3>
            </div>
            <p className="text-gray-400 mb-6 text-lg">
              Get the latest updates on courses, scholarships, and study abroad opportunities delivered to your inbox.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 py-4 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-2xl text-white placeholder:text-gray-500 outline-none focus:border-purple-500 focus:bg-gray-800 transition-all"
              />
              <button className="group px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-2xl font-semibold hover:shadow-xl hover:shadow-purple-500/30 transition-all whitespace-nowrap flex items-center justify-center gap-2">
                Subscribe
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              🔒 We respect your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div> */}

        {/* Contact Info */}
        {/* <div className="mb-16 pb-16 border-b border-gray-800">
          <h3 className="text-white font-bold mb-8 text-xl">Get in Touch</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="group flex items-start gap-4 p-6 bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all">
              <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-2 font-medium">Email Us</p>
                <a href="mailto:support@ HBD Servicesai.com" className="text-white hover:text-purple-400 transition-colors font-medium">
                  support@ HBD Servicesai.com
                </a>
              </div>
            </div>
            <div className="group flex items-start gap-4 p-6 bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all">
              <div className="p-3 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-2 font-medium">Call Us</p>
                <a href="tel:+1234567890" className="text-white hover:text-purple-400 transition-colors font-medium">
                  +1 (234) 567-890
                </a>
              </div>
            </div>
            <div className="group flex items-start gap-4 p-6 bg-gray-800/30 backdrop-blur-sm rounded-2xl border border-gray-700/50 hover:border-purple-500/50 transition-all">
              <div className="p-3 bg-gradient-to-br from-pink-600 to-red-600 rounded-xl group-hover:scale-110 transition-transform">
                <MapPin className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-sm text-gray-500 mb-2 font-medium">Visit Us</p>
                <p className="text-white font-medium">123 Education St, Suite 400<br />San Francisco, CA 94105</p>
              </div>
            </div>
          </div>
        </div> */}

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-sm text-gray-500">
          <p>© 2026 <span className="text-white font-semibold"> HBD Services AI</span>. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
