import React from 'react';
import { LogIn, BookOpen, Users, FileText, Award, Sparkles, CheckCircle, Clock, TrendingUp, ArrowRight, Star, Zap, Shield, Globe, Rocket } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { Theme } from '../hooks/useTheme';

interface LandingDashboardProps {
  onShowLogin: () => void;
  theme: Theme;
  onToggleTheme: () => void;
}

export const LandingDashboard: React.FC<LandingDashboardProps> = ({
  onShowLogin,
  theme,
  onToggleTheme,
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-950 dark:via-slate-900 dark:to-indigo-950 transition-all duration-700 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-br from-indigo-500/10 to-pink-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-full blur-3xl animate-pulse delay-500"></div>
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:100px_100px] dark:bg-[linear-gradient(rgba(255,255,255,.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.02)_1px,transparent_1px)]"></div>
      </div>

      {/* Header */}
      <header className="relative bg-white/60 dark:bg-gray-950/60 backdrop-blur-2xl border-b border-white/10 dark:border-white/5 supports-[backdrop-filter]:bg-white/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-2xl shadow-xl transform hover:scale-110 hover:rotate-3 transition-all duration-300 group">
                <BookOpen className="w-7 h-7 text-white group-hover:scale-110 transition-transform duration-300" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                  Assignment Tracker
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Next-gen Education Platform</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ThemeToggle theme={theme} onToggle={onToggleTheme} />
              
              <button
                onClick={onShowLogin}
                className="group relative flex items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white px-8 py-3 rounded-2xl hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-950 transition-all duration-300 font-semibold shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 hover:-translate-y-0.5"
              >
                <LogIn className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                Login
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-20">
          <div className="relative inline-flex items-center justify-center w-32 h-32 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-[2rem] mb-12 shadow-2xl transform hover:rotate-6 hover:scale-110 transition-all duration-500 group">
            <Sparkles className="w-16 h-16 text-white group-hover:scale-110 transition-transform duration-300" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-[2rem] blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-300"></div>
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-[2rem] blur opacity-20 group-hover:opacity-40 transition-opacity duration-300"></div>
          </div>
          
          <div className="inline-flex items-center gap-2 bg-blue-50 dark:bg-blue-950/30 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-full text-sm font-medium mb-8 border border-blue-200 dark:border-blue-800/50">
            <Star className="w-4 h-4" />
            Trusted by 10,000+ educators worldwide
          </div>
          
          <h1 className="text-7xl font-bold bg-gradient-to-r from-slate-900 via-blue-900 to-slate-900 dark:from-white dark:via-blue-100 dark:to-white bg-clip-text text-transparent mb-8 leading-tight">
            Assignment Tracker
          </h1>
          <p className="text-2xl text-gray-700 dark:text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed font-light">
            The most advanced educational management platform for modern educators. 
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent font-medium">
              Track assignments, manage groups, and engage students
            </span> like never before.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={onShowLogin}
              className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 text-white px-10 py-5 rounded-2xl hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 transition-all duration-300 font-bold text-xl shadow-2xl hover:shadow-blue-500/25 transform hover:scale-105 hover:-translate-y-1"
            >
              <Rocket className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
              Get Started Free
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-400 rounded-2xl blur opacity-0 group-hover:opacity-50 transition-opacity duration-300"></div>
            </button>
            
            <button className="group inline-flex items-center gap-3 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl text-gray-900 dark:text-white px-8 py-5 rounded-2xl hover:bg-white dark:hover:bg-gray-800 transition-all duration-300 font-semibold text-xl shadow-xl hover:shadow-2xl transform hover:scale-105 border border-gray-200 dark:border-gray-700">
              <Globe className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
              View Demo
            </button>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {[
            {
              icon: FileText,
              title: 'Assignment Management',
              description: 'Create, distribute, and track assignments with advanced analytics. Set smart deadlines and monitor real-time progress.',
              color: 'from-blue-500 to-cyan-500',
              stats: '500K+ Assignments',
              accent: 'blue'
            },
            {
              icon: Users,
              title: 'Group Organization',
              description: 'Smart group management with AI-powered recommendations. Foster collaboration and peer learning.',
              color: 'from-emerald-500 to-teal-500',
              stats: '1M+ Students',
              accent: 'emerald'
            },
            {
              icon: Award,
              title: 'Grading System',
              description: 'AI-assisted grading with detailed rubrics, instant feedback, and comprehensive performance analytics.',
              color: 'from-purple-500 to-pink-500',
              stats: '99.9% Accuracy',
              accent: 'purple'
            },
            {
              icon: Zap,
              title: 'Real-time Tracking',
              description: 'Lightning-fast real-time updates with instant notifications and progress tracking across all devices.',
              color: 'from-orange-500 to-red-500',
              stats: '<1ms Response',
              accent: 'orange'
            },
            {
              icon: Shield,
              title: 'Submission Portal',
              description: 'Enterprise-grade security with encrypted submissions, version control, and plagiarism detection.',
              color: 'from-indigo-500 to-blue-500',
              stats: '100% Secure',
              accent: 'indigo'
            },
            {
              icon: TrendingUp,
              title: 'Analytics Dashboard',
              description: 'Advanced ML-powered analytics with predictive insights, performance trends, and actionable recommendations.',
              color: 'from-violet-500 to-purple-500',
              stats: 'AI-Powered',
              accent: 'violet'
            }
          ].map((feature, index) => (
            <div key={index} className="group relative bg-white/60 dark:bg-gray-900/60 backdrop-blur-2xl rounded-3xl shadow-xl border border-white/20 dark:border-white/10 p-8 hover:shadow-2xl hover:scale-105 hover:-translate-y-2 transition-all duration-500 overflow-hidden">
              {/* Background gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-gray-50/50 dark:to-gray-800/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className={`relative inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${feature.color} rounded-3xl mb-8 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                <feature.icon className="w-10 h-10 text-white group-hover:scale-110 transition-transform duration-300" />
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} rounded-3xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300`}></div>
              </div>
              
              <h3 className="relative text-2xl font-bold text-gray-900 dark:text-white mb-4 group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                {feature.title}
              </h3>
              <p className="relative text-gray-700 dark:text-gray-300 mb-6 leading-relaxed text-lg">
                {feature.description}
              </p>
              <div className="relative flex items-center justify-between">
                <span className={`text-lg font-bold bg-gradient-to-r ${feature.color} bg-clip-text text-transparent`}>
                  {feature.stats}
                </span>
                <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-12 transition-all duration-300`}>
                  <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform duration-300" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="relative bg-white/60 dark:bg-gray-900/60 backdrop-blur-2xl rounded-[3rem] shadow-2xl border border-white/20 dark:border-white/10 p-12 mb-20 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-indigo-500/5 rounded-[3rem]"></div>
          
          <div className="relative text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-100 to-purple-100 dark:from-blue-950/50 dark:to-purple-950/50 text-blue-700 dark:text-blue-300 px-6 py-3 rounded-full text-lg font-semibold mb-8 border border-blue-200 dark:border-blue-800/50">
              <Zap className="w-5 h-5" />
              Powering the future of education
            </div>
            
            <h2 className="text-5xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-gray-900 dark:from-white dark:via-blue-100 dark:to-white bg-clip-text text-transparent mb-6">
              Trusted by Educators Worldwide
            </h2>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              Join millions of educators who have revolutionized their teaching experience with our cutting-edge platform
            </p>
          </div>
          
          <div className="relative grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Active Users', value: '2.5M+', icon: Users, color: 'from-blue-500 to-cyan-500' },
              { label: 'Assignments Created', value: '50M+', icon: FileText, color: 'from-emerald-500 to-teal-500' },
              { label: 'Success Rate', value: '99.9%', icon: CheckCircle, color: 'from-purple-500 to-pink-500' },
              { label: 'Countries', value: '150+', icon: Globe, color: 'from-orange-500 to-red-500' }
            ].map((stat, index) => (
              <div key={index} className="text-center group cursor-pointer">
                <div className={`inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br ${stat.color} rounded-2xl mb-4 shadow-2xl group-hover:scale-110 group-hover:rotate-6 transition-all duration-300`}>
                  <stat.icon className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-300" />
                  <div className={`absolute inset-0 bg-gradient-to-br ${stat.color} rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300`}></div>
                </div>
                <div className="text-4xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent mb-2 group-hover:scale-110 transition-transform duration-300">
                  {stat.value}
                </div>
                <div className="text-lg font-medium text-gray-600 dark:text-gray-400 group-hover:text-gray-900 dark:group-hover:text-white transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="relative text-center bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-[3rem] p-16 shadow-2xl overflow-hidden">
          {/* Background decoration */}
          <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,.1)_1px,transparent_1px),linear-gradient(-45deg,rgba(255,255,255,.1)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-white/10 to-transparent"></div>
          
          <div className="relative">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-full text-lg font-semibold mb-8 border border-white/30">
              <Rocket className="w-5 h-5" />
              Ready to transform education?
            </div>
            
            <h2 className="text-6xl font-bold text-white mb-6 leading-tight">
              Ready to Transform Your Classroom?
            </h2>
            <p className="text-blue-100 mb-12 text-2xl max-w-4xl mx-auto leading-relaxed">
              Join millions of educators worldwide who are already using Assignment Tracker to 
              <span className="text-white font-semibold"> revolutionize their teaching experience</span> and 
              maximize student success.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
              <button
                onClick={onShowLogin}
                className="group relative inline-flex items-center gap-3 bg-white text-blue-600 px-12 py-6 rounded-2xl hover:bg-gray-50 transition-all duration-300 font-bold text-xl shadow-2xl hover:shadow-white/25 transform hover:scale-105 hover:-translate-y-1"
              >
                <LogIn className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                Start Free Today
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              
              <button
                onClick={onShowLogin}
                className="group inline-flex items-center gap-3 bg-white/10 backdrop-blur-xl text-white px-10 py-6 rounded-2xl hover:bg-white/20 transition-all duration-300 font-bold text-xl border border-white/20 hover:border-white/40 transform hover:scale-105 shadow-xl"
              >
                <Globe className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" />
                Watch Demo
              </button>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-white/80">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                <span className="text-lg">Free 30-day trial</span>
              </div>
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span className="text-lg">Enterprise security</span>
              </div>
              <div className="flex items-center gap-2">
                <Zap className="w-5 h-5" />
                <span className="text-lg">Setup in 5 minutes</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative bg-white/60 dark:bg-gray-950/60 backdrop-blur-2xl border-t border-white/10 dark:border-white/5 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="relative flex items-center justify-center w-12 h-12 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-2xl shadow-xl">
                <BookOpen className="w-6 h-6 text-white" />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-purple-400 rounded-2xl blur opacity-50"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text text-transparent">
                Assignment Tracker
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-lg font-medium">
              © 2024 Assignment Tracker. Revolutionizing education through cutting-edge technology.
            </p>
            <p className="text-gray-500 dark:text-gray-500 text-sm mt-2">
              Built with ❤️ for educators worldwide
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};