import { Clock, Users, Star, TrendingUp, ArrowRight, MapPin, Bookmark } from 'lucide-react';

export function PopularCourses() {
  const courses = [
    {
      title: 'Master of Computer Science',
      university: 'Stanford University',
      location: 'United States',
      duration: '2 years',
      students: '500+',
      rating: 4.9,
      reviews: 328,
      tuition: '$54,315/year',
      category: 'Technology',
      trending: true,
      image: 'https://images.unsplash.com/photo-1498243691581-b145c3f54a5a?w=600&h=400&fit=crop',
    },
    {
      title: 'MBA - Business Administration',
      university: 'London Business School',
      location: 'United Kingdom',
      duration: '2 years',
      students: '800+',
      rating: 4.8,
      reviews: 542,
      tuition: '£92,735/year',
      category: 'Business',
      trending: true,
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
    },
    {
      title: 'Bachelor of Engineering',
      university: 'Technical University Munich',
      location: 'Germany',
      duration: '3 years',
      students: '1,200+',
      rating: 4.7,
      reviews: 892,
      tuition: 'Tuition Free',
      category: 'Engineering',
      trending: false,
      image: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?w=600&h=400&fit=crop',
    },
    // {
    //   title: 'Medicine & Surgery',
    //   university: 'University of Melbourne',
    //   location: 'Australia',
    //   duration: '4 years',
    //   students: '600+',
    //   rating: 4.9,
    //   reviews: 445,
    //   tuition: 'AUD $85,000/year',
    //   category: 'Medicine',
    //   trending: true,
    //   image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=600&h=400&fit=crop',
    // },
    // {
    //   title: 'Master of Data Science',
    //   university: 'ETH Zurich',
    //   location: 'Switzerland',
    //   duration: '1.5 years',
    //   students: '400+',
    //   rating: 4.8,
    //   reviews: 267,
    //   tuition: 'CHF 1,460/year',
    //   category: 'Technology',
    //   trending: false,
    //   image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    // },
    // {
    //   title: 'Bachelor of Arts & Design',
    //   university: 'Rhode Island School of Design',
    //   location: 'United States',
    //   duration: '4 years',
    //   students: '350+',
    //   rating: 4.7,
    //   reviews: 198,
    //   tuition: '$58,420/year',
    //   category: 'Arts',
    //   trending: false,
    //   image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop',
    // },
  ];

  const categoryColors: Record<string, string> = {
    Technology: 'bg-blue-100 text-blue-700 border-blue-200',
    Business: 'bg-purple-100 text-purple-700 border-purple-200',
    Engineering: 'bg-orange-100 text-orange-700 border-orange-200',
    Medicine: 'bg-red-100 text-red-700 border-red-200',
    Arts: 'bg-pink-100 text-pink-700 border-pink-200',
  };

  return (
    <section id="courses" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-100 to-red-100 rounded-full mb-6">
              <TrendingUp className="w-4 h-4 text-orange-600" />
              <span className="text-sm font-semibold text-orange-900">Hot Right Now</span>
            </div>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 leading-tight">
              Most Popular{' '}
              <span className="bg-[#1068b2] bg-clip-text text-transparent">
                Programs
              </span>
            </h2>
            <p className="text-xl text-gray-600">
              Discover the most sought-after courses chosen by thousands of international students
            </p>
          </div>
          <button className="group hidden lg:flex items-center gap-2 px-8 py-4 bg-[#1068b2] text-white rounded-2xl font-semibold hover:shadow-xl transition-all">
            Explore All Courses
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl overflow-hidden border border-gray-100 hover:border-transparent hover:shadow-2xl hover:shadow-purple-500/10 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Image */}
              <div className="relative h-56 overflow-hidden bg-gray-100">
                <img
                  src={course.image}
                  alt={course.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                {/* Trending Badge */}
                {course.trending && (
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-full text-xs font-bold shadow-lg">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Trending
                  </div>
                )}

                {/* Category Badge */}
                <div className={`absolute top-4 right-4 px-3 py-1.5 ${categoryColors[course.category]} rounded-full text-xs font-semibold border backdrop-blur-sm`}>
                  {course.category}
                </div>

                {/* Bookmark */}
                <button className="absolute bottom-4 right-4 p-2.5 bg-white/90 backdrop-blur-sm rounded-full hover:bg-white transition-colors shadow-lg">
                  <Bookmark className="w-5 h-5 text-gray-700" />
                </button>

                {/* Rating */}
                <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-bold text-gray-900">{course.rating}</span>
                  <span className="text-xs text-gray-600">({course.reviews})</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2  transition-all">
                  {course.title}
                </h3>
                <p className="text-gray-700 font-medium mb-1">{course.university}</p>
                <div className="flex items-center gap-1 text-gray-500 text-sm mb-6">
                  <MapPin className="w-4 h-4" />
                  <span>{course.location}</span>
                </div>

                {/* Stats */}
                <div className="flex items-center gap-4 text-sm text-gray-600 mb-6 pb-6 border-b border-gray-100">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-gray-400" />
                    <span>{course.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>{course.students}</span>
                  </div>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs text-gray-500 mb-1">Annual Tuition</p>
                    <p className="text-lg font-bold bg-[#1068b2] bg-clip-text text-transparent">
                      {course.tuition}
                    </p>
                  </div>
                  <button className="cursor-pointer group/btn flex items-center gap-2 px-5 py-2.5 bg-gray-100 hover:bg-[#1068b2] text-gray-700 hover:text-white rounded-xl font-medium transition-all">
                    <span>Details</span>
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile CTA */}
        <div className="text-center mt-12 lg:hidden">
          <button className="group flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-[#1068b2] text-white rounded-2xl font-semibold">
            Explore All Courses
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </section>
  );
}
