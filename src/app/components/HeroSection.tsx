import { Search, MapPin, ArrowRight, Sparkles, Star, TrendingUp } from 'lucide-react';

export function HeroSection() {
  return (
    <section className="mt-4 relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30">
      {/* Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* <div className="absolute top-1/4 -right-20 w-96 h-96 bg-gradient-to-br from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-blob"></div>
        <div className="absolute top-1/3 -left-20 w-96 h-96 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-gradient-to-br from-pink-400/20 to-blue-400/20 rounded-full blur-3xl animate-blob animation-delay-4000"></div> */}

        {/* Grid Pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:64px_64px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-5xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#1068b2]/10 backdrop-blur-sm rounded-full border border-purple-200/50 mb-8 animate-in fade-in slide-in-from-bottom-3 duration-700">
            <div className="relative">
              <Sparkles className="w-4 h-4 text-[#1068b2] animate-pulse" />
              <div className="absolute inset-0 w-4 h-4 bg-[#1068b2] blur-md animate-pulse"></div>
            </div>
            <span className="text-sm font-semibold bg-[#1068b2] bg-clip-text text-transparent">
              Global Education Platform
            </span>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-green-100 rounded-full">
              <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-xs font-medium text-green-700">Live</span>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold mb-8 leading-[1.1] animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
            Discover Your
            <br />
            <span className="relative inline-block mt-2">
              <span className="relative bg-[#1068b2] bg-clip-text text-transparent">
                Dream University
              </span>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-gray-600 mb-12 leading-relaxed max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
            Connect with <span className="font-semibold text-gray-900">50,000+ programs</span> from <span className="font-semibold text-gray-900">2,000+ universities</span> worldwide.
            Let AI guide your journey to academic excellence.
          </p>
        </div>
      </div>
    </section>
  );
}
