import { Sparkles, MessageSquare, ArrowRight, Zap, Send, Bot } from 'lucide-react';
import { useState } from 'react';

export function AIAssistantCTA() {
  const [messages] = useState([
    {
      type: 'bot',
      text: 'Hi! 👋 I\'m your AI academic assistant. I can help you find the perfect university and program!',
    },
    {
      type: 'user',
      text: 'I want to study computer science abroad with a budget of $30k/year',
    },
    {
      type: 'bot',
      text: 'Perfect! I found 47 excellent CS programs within your budget. Germany and Netherlands have amazing tuition-free options. Would you like to see top recommendations?',
    },
  ]);

  const quickQuestions = [
    '🎓 Find scholarships',
    '🌍 Study in Europe',
    '💰 Low-cost programs',
    '📝 Application help',
  ];

  return (
    <section className="relative py-32 overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600"></div>

      {/* Animated Mesh */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10 bg-[linear-gradient(to_right,#ffffff1a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff1a_1px,transparent_1px)] bg-[size:48px_48px]"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div className="text-white">
            <div className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/20 backdrop-blur-md rounded-full mb-8 border border-white/30">
              <Zap className="w-4 h-4 text-yellow-300" />
              <span className="font-semibold text-sm">Advanced AI Technology</span>
            </div>

            <h2 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Meet Your Personal
              <br />
              <span className="relative inline-block mt-2">
                <span className="absolute inset-0 bg-white blur-2xl opacity-30"></span>
                <span className="relative">AI Counselor</span>
              </span>
            </h2>

            <p className="text-xl text-blue-100 mb-10 leading-relaxed max-w-xl">
              Get instant, personalized guidance powered by AI. From course selection to visa requirements,
              I'm here 24/7 to make your study abroad journey seamless.
            </p>

            <div className="space-y-4 mb-10">
              {[
                {
                  icon: '🎯',
                  text: 'Personalized university & program matching',
                },
                {
                  icon: '💡',
                  text: 'Real-time admission & visa guidance',
                },
                {
                  icon: '💰',
                  text: 'Scholarship discovery & application tips',
                },
                {
                  icon: '📅',
                  text: 'Smart deadline tracking & reminders',
                },
                {
                  icon: '✅',
                  text: 'Document checklist & requirement verification',
                },
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-4 p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 hover:bg-white/20 transition-all">
                  <span className="text-2xl">{feature.icon}</span>
                  <span className="text-white font-medium">{feature.text}</span>
                </div>
              ))}
            </div>

            <button className="group relative px-8 py-5 bg-white text-purple-600 rounded-2xl font-bold text-lg overflow-hidden hover:shadow-2xl hover:shadow-white/20 transition-all">
              <span className="relative z-10 flex items-center gap-3">
                <Sparkles className="w-6 h-6" />
                Start Free Conversation
                <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </button>

            <p className="mt-6 text-sm text-blue-200">
              ✨ No credit card required • Instant responses • 100% free
            </p>
          </div>

          {/* Right - Modern Chat Interface */}
          <div className="relative">
            {/* Glow Effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-[2.5rem] opacity-20 blur-2xl"></div>

            <div className="relative bg-white/95 backdrop-blur-xl rounded-[2rem] shadow-2xl overflow-hidden border border-white/20">
              {/* Chat Header */}
              <div className="relative px-6 py-5 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="relative">
                      <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                        <Bot className="w-7 h-7 text-purple-600" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 border-2 border-white rounded-full animate-pulse"></div>
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-lg"> HBD Services AI</h3>
                      <p className="text-xs text-blue-100 flex items-center gap-2">
                        <span className="w-2 h-2 bg-green-300 rounded-full animate-pulse"></span>
                        Active now • Instant replies
                      </p>
                    </div>
                  </div>
                  <div className="px-3 py-1.5 bg-white/20 backdrop-blur-sm rounded-full text-xs font-semibold text-white">
                    Online
                  </div>
                </div>
              </div>

              {/* Chat Messages */}
              <div className="p-6 space-y-4 h-[400px] overflow-y-auto bg-gradient-to-b from-gray-50 to-white">
                {messages.map((message, index) => (
                  <div
                    key={index}
                    className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[85%] ${
                        message.type === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-[1.5rem] rounded-br-md shadow-lg'
                          : 'bg-white text-gray-900 rounded-[1.5rem] rounded-bl-md shadow-md border border-gray-100'
                      } px-5 py-3.5`}
                    >
                      {message.type === 'bot' && (
                        <div className="flex items-center gap-2 mb-2">
                          <Sparkles className="w-4 h-4 text-purple-600" />
                          <span className="text-xs font-bold text-purple-600">AI Assistant</span>
                        </div>
                      )}
                      <p className="text-sm leading-relaxed font-medium">{message.text}</p>
                    </div>
                  </div>
                ))}

                {/* Typing Indicator */}
                <div className="flex items-center gap-3">
                  <div className="flex gap-1.5 px-4 py-3 bg-white rounded-[1.5rem] rounded-bl-md shadow-md border border-gray-100">
                    <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce"></div>
                    <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce animation-delay-200"></div>
                    <div className="w-2.5 h-2.5 bg-purple-400 rounded-full animate-bounce animation-delay-400"></div>
                  </div>
                  <span className="text-xs text-gray-500 font-medium">AI is thinking...</span>
                </div>
              </div>

              {/* Quick Actions */}
              <div className="px-6 py-4 bg-gray-50/80 backdrop-blur-sm border-t border-gray-200">
                <p className="text-xs font-semibold text-gray-500 mb-3">Quick Actions</p>
                <div className="grid grid-cols-2 gap-2">
                  {quickQuestions.map((question, index) => (
                    <button
                      key={index}
                      className="px-4 py-2.5 bg-white hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 border border-gray-200 hover:border-purple-300 text-gray-700 hover:text-purple-700 text-sm font-medium rounded-xl transition-all hover:shadow-md"
                    >
                      {question}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Input */}
              <div className="px-6 py-5 bg-white border-t border-gray-200">
                <div className="flex items-center gap-3 bg-gray-100 rounded-2xl px-5 py-4 border border-gray-200 focus-within:border-purple-300 focus-within:bg-white transition-all">
                  <MessageSquare className="w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Ask anything about studying abroad..."
                    className="flex-1 bg-transparent outline-none text-gray-700 placeholder:text-gray-400 font-medium"
                  />
                  <button className="p-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl hover:shadow-lg hover:shadow-purple-500/30 transition-all">
                    <Send className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
