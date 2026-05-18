export function UniversityPartners() {
  const universities = [
    { name: 'Stanford University', logo: '🎓' },
    { name: 'MIT', logo: '🏛️' },
    { name: 'University of Oxford', logo: '📖' },
    { name: 'Harvard University', logo: '🎯' },
    { name: 'University of Cambridge', logo: '⚡' },
    { name: 'Yale University', logo: '🌟' },
    { name: 'Princeton University', logo: '🔬' },
    { name: 'Columbia University', logo: '🏆' },
    { name: 'ETH Zurich', logo: '🔭' },
    { name: 'UC Berkeley', logo: '🎨' },
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-white to-gray-50 border-y border-gray-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1068b2]/10 rounded-full mb-4">
            <span className="text-2xl">🤝</span>
            <span className="text-sm font-semibold text-gray-600 uppercase tracking-wider">
              Global Network
            </span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Trusted By{' '}
            <span className="bg-[#1068b2] bg-clip-text text-transparent">
              2,000+ Universities
            </span>
          </h2>
          <p className="text-gray-600">
            Partnering with the world's leading educational institutions
          </p>
        </div>
      </div>

      <div className="relative">
        {/* Gradient Overlays */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-gray-50 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-gray-50 to-transparent z-10 pointer-events-none"></div>

        {/* Scrolling Container */}
        <div className="flex gap-6 animate-scroll">
          {/* Duplicate the array twice for seamless loop */}
          {[...universities, ...universities, ...universities].map((uni, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex items-center gap-4 px-8 py-5 bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg hover:border-purple-200 transition-all group"
            >
              <span className="text-4xl group-hover:scale-110 transition-transform">{uni.logo}</span>
              <span className="font-bold text-gray-800 whitespace-nowrap text-lg  group-hover:text-[#1068b2] transition-all">
                {uni.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
