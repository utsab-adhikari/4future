export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-gray-800">
      
      {/* Enhanced Navbar */}
      <nav className="w-full flex justify-between items-center py-6 max-w-7xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          SearchTheInfo
        </h1>
        <div className="flex space-x-4 sm:space-x-6 text-sm sm:text-base">
          <a href="#features" className="hover:text-blue-600 transition-colors duration-300 font-medium">Features</a>
          <a href="#about" className="hover:text-blue-600 transition-colors duration-300 font-medium">About</a>
          <a href="#contact" className="hover:text-blue-600 transition-colors duration-300 font-medium">Contact</a>
        </div>
      </nav>

      {/* Enhanced Hero Section */}
      <section className="flex flex-col-reverse md:flex-row items-center justify-between max-w-7xl w-full my-12 md:my-20 gap-8 md:gap-12">
        <div className="md:w-1/2 space-y-6 text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
            Discover Knowledge
            <span className="block bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Instantly
            </span>
          </h2>
          <p className="text-gray-600 text-base sm:text-lg md:text-xl leading-relaxed max-w-2xl">
            SearchTheInfo helps you explore information from history, technology, society, and more in a simple, fast, and organized way.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 sm:px-8 sm:py-4 rounded-xl hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl font-semibold">
              Get Started Free
            </button>
            <button className="border-2 border-gray-300 text-gray-700 px-6 py-3 sm:px-8 sm:py-4 rounded-xl hover:border-blue-500 hover:text-blue-600 transition-all duration-300 font-semibold">
              Watch Demo
            </button>
          </div>
        </div>
        <div className="md:w-1/2 flex justify-center">
          <div className="relative">
            <div className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl shadow-2xl transform rotate-3 hover:rotate-0 transition-transform duration-500 flex items-center justify-center">
              <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 m-4 text-white text-center">
                <span className="text-4xl">🔍</span>
                <p className="mt-4 font-semibold">Smart Search</p>
              </div>
            </div>
            {/* Floating elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 bg-yellow-400 rounded-full opacity-80 animate-pulse"></div>
            <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-green-400 rounded-full opacity-80 animate-bounce"></div>
          </div>
        </div>
      </section>

      {/* Enhanced Features Section */}
      <section id="features" className="max-w-7xl w-full my-16 md:my-24">
        <div className="text-center mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Explore Diverse Knowledge
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Access comprehensive information across multiple domains with our intelligent search platform
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              icon: "📜",
              title: "Historical Archives",
              description: "Access historical events, civilizations, and key figures with detailed timelines and context.",
              color: "from-orange-400 to-red-500"
            },
            {
              icon: "💻",
              title: "Technology Hub",
              description: "Stay updated with the latest tech trends, engineering breakthroughs, and innovations.",
              color: "from-blue-400 to-cyan-500"
            },
            {
              icon: "🌍",
              title: "Society & Culture",
              description: "Understand social patterns, cultural developments, and modern societal trends.",
              color: "from-green-400 to-emerald-500"
            }
          ].map((feature, index) => (
            <div 
              key={index}
              className="group bg-white/80 backdrop-blur-sm p-6 sm:p-8 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-white/50"
            >
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                {feature.icon}
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Enhanced About Section */}
      <section id="about" className="max-w-4xl w-full my-16 md:my-24">
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 sm:p-12 shadow-xl border border-white/50">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-900 mb-8">
            About SearchTheInfo
          </h2>
          <div className="space-y-6 text-gray-700 text-lg leading-relaxed">
            <p>
              <strong className="text-blue-600">SearchTheInfo</strong> is your ultimate platform for exploring knowledge in a structured, intuitive way. Whether you're a student, researcher, or lifelong learner, our platform helps you discover information quickly and effectively.
            </p>
            <p>
              Our mission is to make knowledge accessible to everyone, breaking down complex information into easily understandable insights across various domains including history, technology, and social sciences.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8 text-center">
            {[
              { number: "10K+", label: "Articles" },
              { number: "50+", label: "Categories" },
              { number: "24/7", label: "Available" },
              { number: "99.9%", label: "Uptime" }
            ].map((stat, index) => (
              <div key={index} className="p-4">
                <div className="text-xl sm:text-2xl font-bold text-blue-600">{stat.number}</div>
                <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Contact Section */}
      <section id="contact" className="max-w-2xl w-full my-16 md:my-24">
        <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-3xl p-8 sm:p-12 shadow-2xl text-white">
          <h2 className="text-2xl sm:text-3xl font-bold text-center mb-2">
            Get in Touch
          </h2>
          <p className="text-blue-100 text-center mb-8">
            Have questions or suggestions? We'd love to hear from you!
          </p>
          <form className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 placeholder-blue-200 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 placeholder-blue-200 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300"
              />
            </div>
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full p-4 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 placeholder-blue-200 text-white focus:outline-none focus:ring-2 focus:ring-white/50 transition-all duration-300 resize-none"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-white text-blue-600 px-8 py-4 rounded-xl hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl font-bold text-lg"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>

      {/* Enhanced Footer */}
      <footer className="w-full bg-white/80 backdrop-blur-sm border-t border-white/50 py-8 text-center text-gray-600 mt-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <div className="text-lg font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              SearchTheInfo
            </div>
            <div className="flex space-x-6 text-sm">
              <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
              <a href="#" className="hover:text-blue-600 transition-colors">Support</a>
            </div>
          </div>
          <div className="mt-6 text-sm text-gray-500">
            &copy; {new Date().getFullYear()} SearchTheInfo. All rights reserved. Made with ❤️ for knowledge seekers.
          </div>
        </div>
      </footer>
    </main>
  );
}