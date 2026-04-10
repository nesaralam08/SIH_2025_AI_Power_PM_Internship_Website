import { MapPin, ArrowUpRight } from 'lucide-react';

export default function JobListingCard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/50 to-purple-50/50 dark:from-gray-900 dark:via-blue-900/20 dark:to-purple-900/20 p-4 sm:p-6 lg:p-8">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-gray-900 dark:text-white mb-4 tracking-tight">
            Featured Positions
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto">
            Discover your next career opportunity
          </p>
        </div>

        {/* Job Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8">
          {/* Job Card 1 */}
          <div className="group relative overflow-hidden bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out border border-white/20 dark:border-gray-800/50 p-6 sm:p-8">
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-purple-500/5 to-pink-500/5 dark:from-blue-400/10 dark:via-purple-400/10 dark:to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              {/* Sector Tag */}
              <div className="mb-4">
                <span className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 bg-gray-50/50 dark:bg-gray-800/50 rounded-xl sm:rounded-2xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm">
                  Technology
                </span>
              </div>
              
              {/* Job Title */}
              <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-gray-900 dark:text-white mb-3 leading-tight tracking-tight">
                Senior Frontend Developer
              </h2>
              
              {/* Company Name */}
              <h3 className="text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 tracking-wide">
                TechFlow Solutions
              </h3>

              {/* Skills Section */}
              <div className="mb-4 sm:mb-6">
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {['React', 'TypeScript', 'Node.js', 'GraphQL'].map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 bg-gray-100/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-200/30 dark:border-gray-700/30 hover:bg-white/80 dark:hover:bg-gray-700/80 hover:scale-105 hover:border-gray-300/50 dark:hover:border-gray-600/50 transition-all duration-300 ease-out"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Location Section */}
              <div className="mb-6 sm:mb-8">
                <div className="flex items-center text-gray-500 dark:text-gray-400">
                  <div className="p-1.5 sm:p-2 bg-gray-100/50 dark:bg-gray-800/50 rounded-lg sm:rounded-xl mr-2 sm:mr-3 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium tracking-wide">San Francisco, CA</span>
                </div>
              </div>

              {/* Apply Button */}
              <button className="w-full group/btn relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 hover:from-blue-700 hover:via-purple-700 hover:to-blue-800 dark:from-blue-500 dark:via-purple-500 dark:to-blue-600 dark:hover:from-blue-600 dark:hover:via-purple-600 dark:hover:to-blue-700 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl sm:rounded-2xl transition-all duration-400 ease-out hover:shadow-xl hover:scale-[1.03] focus:outline-none focus:ring-4 focus:ring-blue-300/50 dark:focus:ring-blue-500/50 backdrop-blur-sm">
                <div className="flex items-center justify-center gap-2">
                  <span className="tracking-wide text-sm sm:text-base">Apply Now</span>
                  <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out"></div>
              </button>
            </div>
          </div>

          {/* Job Card 2 */}
          <div className="group relative overflow-hidden bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out border border-white/20 dark:border-gray-800/50 p-6 sm:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-green-500/5 via-teal-500/5 to-blue-500/5 dark:from-green-400/10 dark:via-teal-400/10 dark:to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <div className="mb-4">
                <span className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600 dark:from-green-400 dark:to-teal-400 bg-gray-50/50 dark:bg-gray-800/50 rounded-xl sm:rounded-2xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm">
                  Design
                </span>
              </div>
              
              <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-gray-900 dark:text-white mb-3 leading-tight tracking-tight">
                UX/UI Designer
              </h2>
              
              <h3 className="text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 tracking-wide">
                Design Studios Inc.
              </h3>

              <div className="mb-4 sm:mb-6">
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {['Figma', 'Adobe XD', 'Sketch', 'Prototyping'].map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 bg-gray-100/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-200/30 dark:border-gray-700/30 hover:bg-white/80 dark:hover:bg-gray-700/80 hover:scale-105 hover:border-gray-300/50 dark:hover:border-gray-600/50 transition-all duration-300 ease-out"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6 sm:mb-8">
                <div className="flex items-center text-gray-500 dark:text-gray-400">
                  <div className="p-1.5 sm:p-2 bg-gray-100/50 dark:bg-gray-800/50 rounded-lg sm:rounded-xl mr-2 sm:mr-3 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium tracking-wide">New York, NY</span>
                </div>
              </div>

              <button className="w-full group/btn relative overflow-hidden bg-gradient-to-r from-green-600 via-teal-600 to-green-700 hover:from-green-700 hover:via-teal-700 hover:to-green-800 dark:from-green-500 dark:via-teal-500 dark:to-green-600 dark:hover:from-green-600 dark:hover:via-teal-600 dark:hover:to-green-700 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl sm:rounded-2xl transition-all duration-400 ease-out hover:shadow-xl hover:scale-[1.03] focus:outline-none focus:ring-4 focus:ring-green-300/50 dark:focus:ring-green-500/50 backdrop-blur-sm">
                <div className="flex items-center justify-center gap-2">
                  <span className="tracking-wide text-sm sm:text-base">Apply Now</span>
                  <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out"></div>
              </button>
            </div>
          </div>

          {/* Job Card 3 */}
          <div className="group relative overflow-hidden bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out border border-white/20 dark:border-gray-800/50 p-6 sm:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 via-red-500/5 to-pink-500/5 dark:from-orange-400/10 dark:via-red-400/10 dark:to-pink-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <div className="mb-4">
                <span className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-red-600 dark:from-orange-400 dark:to-red-400 bg-gray-50/50 dark:bg-gray-800/50 rounded-xl sm:rounded-2xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm">
                  Marketing
                </span>
              </div>
              
              <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-gray-900 dark:text-white mb-3 leading-tight tracking-tight">
                Product Manager
              </h2>
              
              <h3 className="text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 tracking-wide">
                Growth Labs
              </h3>

              <div className="mb-4 sm:mb-6">
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {['Strategy', 'Analytics', 'Leadership', 'Agile'].map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 bg-gray-100/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-200/30 dark:border-gray-700/30 hover:bg-white/80 dark:hover:bg-gray-700/80 hover:scale-105 hover:border-gray-300/50 dark:hover:border-gray-600/50 transition-all duration-300 ease-out"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6 sm:mb-8">
                <div className="flex items-center text-gray-500 dark:text-gray-400">
                  <div className="p-1.5 sm:p-2 bg-gray-100/50 dark:bg-gray-800/50 rounded-lg sm:rounded-xl mr-2 sm:mr-3 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium tracking-wide">Austin, TX</span>
                </div>
              </div>

              <button className="w-full group/btn relative overflow-hidden bg-gradient-to-r from-orange-600 via-red-600 to-orange-700 hover:from-orange-700 hover:via-red-700 hover:to-orange-800 dark:from-orange-500 dark:via-red-500 dark:to-orange-600 dark:hover:from-orange-600 dark:hover:via-red-600 dark:hover:to-orange-700 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl sm:rounded-2xl transition-all duration-400 ease-out hover:shadow-xl hover:scale-[1.03] focus:outline-none focus:ring-4 focus:ring-orange-300/50 dark:focus:ring-orange-500/50 backdrop-blur-sm">
                <div className="flex items-center justify-center gap-2">
                  <span className="tracking-wide text-sm sm:text-base">Apply Now</span>
                  <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out"></div>
              </button>
            </div>
          </div>

          {/* Job Card 4 */}
          <div className="group relative overflow-hidden bg-white/70 dark:bg-gray-900/70 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-xl hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 ease-out border border-white/20 dark:border-gray-800/50 p-6 sm:p-8">
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 via-indigo-500/5 to-blue-500/5 dark:from-purple-400/10 dark:via-indigo-400/10 dark:to-blue-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            
            <div className="relative z-10">
              <div className="mb-4">
                <span className="inline-flex items-center px-3 sm:px-4 py-1.5 sm:py-2 text-xs font-bold tracking-wide uppercase text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-indigo-600 dark:from-purple-400 dark:to-indigo-400 bg-gray-50/50 dark:bg-gray-800/50 rounded-xl sm:rounded-2xl border border-gray-200/50 dark:border-gray-700/50 backdrop-blur-sm">
                  Data Science
                </span>
              </div>
              
              <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-gray-900 dark:text-white mb-3 leading-tight tracking-tight">
                Data Scientist
              </h2>
              
              <h3 className="text-base sm:text-lg font-semibold text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 tracking-wide">
                AI Innovations
              </h3>

              <div className="mb-4 sm:mb-6">
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {['Python', 'ML', 'SQL', 'TensorFlow'].map((skill, index) => (
                    <span
                      key={index}
                      className="px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-semibold text-gray-700 dark:text-gray-300 bg-gray-100/60 dark:bg-gray-800/60 backdrop-blur-sm rounded-xl sm:rounded-2xl border border-gray-200/30 dark:border-gray-700/30 hover:bg-white/80 dark:hover:bg-gray-700/80 hover:scale-105 hover:border-gray-300/50 dark:hover:border-gray-600/50 transition-all duration-300 ease-out"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mb-6 sm:mb-8">
                <div className="flex items-center text-gray-500 dark:text-gray-400">
                  <div className="p-1.5 sm:p-2 bg-gray-100/50 dark:bg-gray-800/50 rounded-lg sm:rounded-xl mr-2 sm:mr-3 backdrop-blur-sm border border-gray-200/30 dark:border-gray-700/30">
                    <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                  <span className="text-xs sm:text-sm font-medium tracking-wide">Seattle, WA</span>
                </div>
              </div>

              <button className="w-full group/btn relative overflow-hidden bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-700 hover:from-purple-700 hover:via-indigo-700 hover:to-purple-800 dark:from-purple-500 dark:via-indigo-500 dark:to-purple-600 dark:hover:from-purple-600 dark:hover:via-indigo-600 dark:hover:to-purple-700 text-white font-bold py-3 sm:py-4 px-6 sm:px-8 rounded-xl sm:rounded-2xl transition-all duration-400 ease-out hover:shadow-xl hover:scale-[1.03] focus:outline-none focus:ring-4 focus:ring-purple-300/50 dark:focus:ring-purple-500/50 backdrop-blur-sm">
                <div className="flex items-center justify-center gap-2">
                  <span className="tracking-wide text-sm sm:text-base">Apply Now</span>
                  <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4 group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-300" />
                </div>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700 ease-out"></div>
              </button>
            </div>
          </div>
        </div>

        
      </div>
    </div>
  );
}