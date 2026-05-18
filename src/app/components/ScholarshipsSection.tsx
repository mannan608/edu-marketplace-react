import { Award, DollarSign, Calendar, Users, TrendingUp, ArrowRight } from 'lucide-react';

export function ScholarshipsSection() {
  const scholarships = [
    {
      title: 'Full Tuition Merit Scholarship',
      provider: 'Global Education Foundation',
      amount: '$50,000/year',
      deadline: 'Dec 15, 2026',
      applicants: '2,500+',
      eligibility: 'International students with GPA 3.5+',
      type: 'Merit-Based',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      title: 'STEM Excellence Award',
      provider: 'Tech Innovation Fund',
      amount: '$35,000/year',
      deadline: 'Jan 30, 2027',
      applicants: '1,800+',
      eligibility: 'STEM majors with research experience',
      type: 'Field-Specific',
      color: 'from-purple-500 to-pink-500',
    },
    {
      title: 'International Student Grant',
      provider: 'World University Consortium',
      amount: '$25,000',
      deadline: 'Mar 1, 2027',
      applicants: '3,200+',
      eligibility: 'All international undergraduate students',
      type: 'Need-Based',
      color: 'from-orange-500 to-red-500',
    },
  ];

  return (
    <section id="scholarships" className="py-24 bg-[#1068b2]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#1068b2]/10 rounded-full mb-6">
            <Award className="w-4 h-4 text-[#1068b2]" />
            <span className="text-sm font-semibold text-[#1068b2]">Financial Aid</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
            Discover Your{' '}
            <span className="bg-[#1068b2] bg-clip-text text-transparent">
              Scholarship Match
            </span>
          </h2>
          <p className="text-xl text-gray-600 leading-relaxed mb-8">
            AI-powered scholarship finder matches you with thousands of funding opportunities
          </p>
          <button className="group px-8 py-4 bg-[#1068b2] text-white rounded-2xl font-semibold hover:shadow-xl  transition-all flex items-center gap-2 mx-auto">
            Find My Scholarships
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Scholarships Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {scholarships.map((scholarship, index) => (
            <div
              key={index}
              className="group bg-white rounded-3xl p-8 border border-gray-200 hover:border-transparent hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className={`p-4 bg-[#1068b2]/10 ${scholarship.color} rounded-2xl`}>
                  <Award className="w-7 h-7 text-[#1068b2]" />
                </div>
                <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full">
                  {scholarship.type}
                </span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold text-gray-900 mb-2 ">
                {scholarship.title}
              </h3>
              <p className="text-gray-600 mb-6">{scholarship.provider}</p>

              {/* Amount */}
              <div className="flex items-center gap-2 mb-6 p-4 bg-[#1068b2]/10 rounded-xl">
                <DollarSign className="w-5 h-5 text-[#1068b2]" />
                <span className="text-2xl font-bold bg-[#1068b2] bg-clip-text text-transparent">
                  {scholarship.amount}
                </span>
              </div>

              {/* Details */}
              <div className="space-y-3 mb-6 text-sm">
                <div className="flex items-center gap-2 text-gray-600">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span>Deadline: <strong className="text-gray-900">{scholarship.deadline}</strong></span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <Users className="w-4 h-4 text-gray-400" />
                  <span>{scholarship.applicants} applicants</span>
                </div>
              </div>

              {/* Eligibility */}
              <div className="p-4 bg-gray-50 rounded-xl mb-6">
                <p className="text-xs text-gray-500 mb-1">Eligibility</p>
                <p className="text-sm text-gray-700 font-medium">{scholarship.eligibility}</p>
              </div>

              {/* CTA */}
              <button className="w-full py-3 bg-[#1068b2] text-white rounded-xl font-medium hover:shadow-lg transition-all">
                Apply Now
              </button>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 p-8 bg-white/70 backdrop-blur-sm rounded-3xl border border-white/50 shadow-xl">
          {[
            { icon: Award, value: '10K+', label: 'Active Scholarships' },
            { icon: DollarSign, value: '$5B+', label: 'Total Funding' },
            { icon: Users, value: '500K+', label: 'Recipients' },
            { icon: TrendingUp, value: '85%', label: 'Success Rate' },
          ].map((stat, index) => (
            <div key={index} className="text-center">
              <div className="inline-flex p-3 bg-[#1068b2]/10 rounded-2xl mb-3">
                <stat.icon className="w-6 h-6 text-[#1068b2]" />
              </div>
              <div className="text-3xl font-bold bg-[#1068b2] bg-clip-text text-transparent mb-1">
                {stat.value}
              </div>
              <div className="text-gray-600 text-sm font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
