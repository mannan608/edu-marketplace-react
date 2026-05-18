import { Brain, Search, Globe, CheckCircle, Award, MessageCircle, Zap, Shield } from 'lucide-react';

export function FeaturesSection() {
  const features = [
    {
      icon: Brain,
      title: 'AI Academic Assistant',
      description: 'Get instant, personalized course recommendations and admission guidance powered by advanced AI technology.',
      // gradient: 'from-violet-500 via-purple-500 to-fuchsia-500',
      iconBg: 'bg-violet-50',
      iconColor: 'text-violet-600',
    },
    {
      icon: Search,
      title: 'Smart Course Discovery',
      description: 'Advanced filters and AI matching to find programs that perfectly align with your goals and qualifications.',
      // gradient: 'from-blue-500 via-cyan-500 to-teal-500',
      iconBg: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      icon: Globe,
      title: 'Global Network',
      description: 'Access 2,000+ verified universities across 150+ countries with real-time, up-to-date program information.',
      // gradient: 'from-emerald-500 via-green-500 to-teal-500',
      iconBg: 'bg-emerald-50',
      iconColor: 'text-emerald-600',
    },
    {
      icon: CheckCircle,
      title: 'Application Support',
      description: 'Step-by-step guidance, document checklists, and intelligent deadline tracking for stress-free applications.',
      // gradient: 'from-orange-500 via-amber-500 to-yellow-500',
      iconBg: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      icon: Award,
      title: 'Scholarship Finder',
      description: 'Discover thousands of scholarships matched to your profile with application tips and deadline alerts.',
      // gradient: 'from-indigo-500 via-purple-500 to-pink-500',
      iconBg: 'bg-indigo-50',
      iconColor: 'text-indigo-600',
    },
    {
      icon: MessageCircle,
      title: '24/7 Expert Support',
      description: 'Round-the-clock AI assistance plus access to education counselors for personalized human expertise.',
      // gradient: 'from-pink-500 via-rose-500 to-red-500',
      iconBg: 'bg-pink-50',
      iconColor: 'text-pink-600',
    },
  ];

  return (
    <section id="ai-assistant" className="py-24 bg-gradient-to-b from-white via-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1068b2]/10 rounded-full mb-6">
            <Zap className="w-4 h-4 text-[#1068b2]" />
            <span className="text-sm font-semibold text-[#1068b2]">Powered by AI</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Everything You Need to{' '}
            <span className="relative inline-block">
              <span className="absolute inset-0 bg-[#1068b2] blur-xl opacity-20"></span>
              <span className="relative bg-[#1068b2] bg-clip-text text-transparent">
                Succeed
              </span>
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Comprehensive tools and resources designed to make your study abroad journey seamless
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="cursor-pointer group relative bg-white rounded-3xl p-8 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 hover:-translate-y-2 border border-gray-100"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Gradient Border Effect */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity -z-10 blur-xl`}></div>

              {/* Icon */}
              <div className="relative mb-6">
                <div className={`inline-flex p-4 rounded-2xl ${feature.iconBg} group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
                </div>
                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-gray-100 to-transparent rounded-full -z-10 blur-2xl"></div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold mb-3 text-gray-900 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text group-hover:from-blue-600 group-hover:to-purple-600 transition-all">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              {/* Hover Arrow */}
              <div className="mt-6 flex items-center gap-2 text-transparent group-hover:text-purple-600 transition-colors">
                <span className="text-sm font-semibold">Learn more</span>
                <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Badge */}
        {/* <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full border border-green-200">
            <Shield className="w-5 h-5 text-green-600" />
            <span className="text-sm font-semibold text-green-900">
              Trusted by 1M+ students worldwide
            </span>
          </div>
        </div> */}
      </div>
    </section>
  );
}
