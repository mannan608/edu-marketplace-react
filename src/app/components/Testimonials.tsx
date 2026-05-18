import { Star, Quote, CheckCircle } from 'lucide-react';

export function Testimonials() {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      country: '🇺🇸 USA',
      university: 'University of Oxford',
      program: 'Master of Law',
      image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
      rating: 5,
      verified: true,
      text: ' HBD Services AI made my dream of studying at Oxford a reality. The AI assistant helped me find the perfect program and guided me through every step of the application process.',
    },
    {
      name: 'Raj Patel',
      country: '🇮🇳 India',
      university: 'MIT',
      program: 'Computer Science PhD',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
      rating: 5,
      verified: true,
      text: 'The scholarship finder feature helped me secure full funding for my PhD at MIT. I couldn\'t have done it without the personalized recommendations and deadline tracking.',
    },
    {
      name: 'Maria Garcia',
      country: '🇪🇸 Spain',
      university: 'Stanford University',
      program: 'MBA',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
      rating: 5,
      verified: true,
      text: 'As a working professional, I needed flexible support. The 24/7 AI assistant answered my questions at any time, and the platform made comparing programs incredibly easy.',
    },
    {
      name: 'Chen Wei',
      country: '🇨🇳 China',
      university: 'ETH Zurich',
      program: 'Data Science',
      image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop',
      rating: 5,
      verified: true,
      text: 'The visa guidance and document checklist were game-changers. Everything was organized in one place, and the AI helped me prepare a strong application.',
    },
    {
      name: 'Amara Okafor',
      country: '🇳🇬 Nigeria',
      university: 'University of Toronto',
      program: 'Medicine',
      image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop',
      rating: 5,
      verified: true,
      text: 'Finding the right medical school seemed impossible until I discovered  HBD Services AI. The platform connected me with schools that matched my qualifications perfectly.',
    },
    {
      name: 'Lucas Silva',
      country: '🇧🇷 Brazil',
      university: 'TU Munich',
      program: 'Engineering',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
      rating: 5,
      verified: true,
      text: 'The AI assistant understood my budget constraints and helped me find an excellent tuition-free program in Germany. Now I\'m studying at one of Europe\'s top universities!',
    },
  ];

  return (
    <section id="success-stories" className="py-24 bg-gradient-to-b from-gray-50 via-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-100 to-emerald-100 rounded-full mb-6">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-sm font-semibold text-green-900">Real Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Students{' '}
            <span className="relative inline-block">
              <span className="absolute inset-0 bg-[#1068b2] blur-xl opacity-20"></span>
              <span className="relative bg-[#1068b2] bg-clip-text text-transparent">
                Worldwide
              </span>
            </span>{' '}
            Trust Us
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed">
            Join over 1 million students who achieved their academic dreams with  HBD Services AI
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl p-8 hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 hover:-translate-y-2 border border-gray-100"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-[#1068b2]/10 rounded-2xl flex items-center justify-center shadow-lg rotate-12 group-hover:rotate-0 transition-transform">
                <Quote className="w-8 h-8 text-[#1068b2]" />
              </div>

              {/* Profile */}
              <div className="flex items-start gap-4 mb-6">
                <div className="relative">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-2xl object-cover shadow-md"
                  />
                  {testimonial.verified && (
                    <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-[#1068b2] rounded-full flex items-center justify-center border-2 border-white shadow-md">
                      <CheckCircle className="w-4 h-4 text-white fill-white" />
                    </div>
                  )}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-lg">{testimonial.name}</h3>
                  <p className="text-sm text-gray-600">{testimonial.country}</p>
                  {testimonial.verified && (
                    <span className="inline-flex items-center gap-1 mt-1 text-xs font-medium text-blue-600">
                      <CheckCircle className="w-3 h-3" />
                      Verified Student
                    </span>
                  )}
                </div>
              </div>

              {/* Rating */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 leading-relaxed mb-8 relative">
                <span className="text-4xl text-purple-200 absolute -left-2 -top-2">"</span>
                <span className="relative">{testimonial.text}</span>
              </p>

              {/* University Info */}
              <div className="pt-6 border-t border-gray-100">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-[#1068b2] rounded-full"></div>
                  <p className="font-bold text-gray-900">{testimonial.university}</p>
                </div>
                <p className="text-sm text-gray-600 ml-4">{testimonial.program}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-20 text-center">
          <div className="inline-flex flex-col items-center gap-6 p-10 bg-[#1068b2]/10 rounded-3xl border border-purple-100">
            <div className="flex -space-x-4">
              {testimonials.slice(0, 4).map((t, i) => (
                <img
                  key={i}
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full border-4 border-white shadow-lg"
                />
              ))}
              <div className="w-12 h-12 rounded-full border-4 border-white bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold text-sm shadow-lg">
                +1M
              </div>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                Ready to Start Your Journey?
              </h3>
              <p className="text-gray-600 mb-6">
                Join thousands of successful students who found their dream university
              </p>
              <button className="px-8 py-4 bg-[#1068b2] text-white rounded-2xl font-semibold hover:shadow-xl transition-all">
                Get Started for Free
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
