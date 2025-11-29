import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../components/Button';
import { ArrowRight, Check, BarChart2, Globe, Shield } from 'lucide-react';
import { PLANS } from '../constants';

export const Landing: React.FC = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navbar */}
      <nav className="border-b border-gray-100 bg-white/80 backdrop-blur-md fixed w-full z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <BarChart2 className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">ListingBott</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/login" className="text-sm font-medium text-gray-600 hover:text-gray-900">Sign In</Link>
            <Link to="/register">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Boost your Domain Rating with <span className="text-indigo-600">Automated Submissions</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            ListingBott helps you get listed on 500+ high-authority directories in clicks, not weeks. Improve SEO, gain backlinks, and drive traffic.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/register">
              <Button size="lg" className="h-12 px-8">Start for Free <ArrowRight className="ml-2 w-4 h-4"/></Button>
            </Link>
            <Button size="lg" variant="outline" className="h-12 px-8">View Directory List</Button>
          </div>
          <div className="pt-8 flex items-center justify-center gap-8 text-sm text-gray-500">
             <div className="flex items-center gap-2"><Check className="text-green-500 w-4 h-4" /> No Credit Card Required</div>
             <div className="flex items-center gap-2"><Check className="text-green-500 w-4 h-4" /> 100% White Hat SEO</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
           <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6">
                 <Globe className="text-blue-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">500+ Directories</h3>
              <p className="text-gray-600">We curate the best high-DA directories sorted by niche and traffic to ensure maximum impact.</p>
           </div>
           <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
                 <BarChart2 className="text-indigo-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Real-time Tracking</h3>
              <p className="text-gray-600">Track every single submission status. See when you are queued, submitted, and verified live.</p>
           </div>
           <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6">
                 <Shield className="text-green-600 w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Safe & Secure</h3>
              <p className="text-gray-600">We drip-feed submissions over time to appear natural to search engines. No spam, ever.</p>
           </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="py-20 px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold text-gray-900">Simple, Transparent Pricing</h2>
          <p className="text-gray-500 mt-2">Pay once per website. No recurring monthly subscriptions.</p>
        </div>
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8">
          {PLANS.map((plan, idx) => (
             <div key={plan.id} className={`p-8 rounded-2xl border ${idx === 1 ? 'border-indigo-600 shadow-xl relative' : 'border-gray-200'}`}>
                {idx === 1 && <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-600 text-white px-3 py-1 rounded-full text-sm font-medium">Most Popular</span>}
                <h3 className="text-xl font-bold text-gray-900">{plan.name}</h3>
                <div className="mt-4 mb-6">
                   <span className="text-4xl font-extrabold text-gray-900">${plan.price}</span>
                   <span className="text-gray-500">/site</span>
                </div>
                <ul className="space-y-4 mb-8">
                   {plan.features.map((f, i) => (
                      <li key={i} className="flex items-center gap-3 text-gray-600">
                         <Check className="w-5 h-5 text-indigo-600 shrink-0" /> {f}
                      </li>
                   ))}
                </ul>
                <Link to="/register">
                  <Button variant={idx === 1 ? 'primary' : 'outline'} className="w-full h-12">Get Started</Button>
                </Link>
             </div>
          ))}
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div className="col-span-1">
             <span className="text-white text-lg font-bold">ListingBott</span>
             <p className="mt-4 text-sm">Automating SEO success one directory at a time.</p>
          </div>
          <div>
             <h4 className="text-white font-medium mb-4">Product</h4>
             <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Directory List</a></li>
                <li><a href="#" className="hover:text-white">Pricing</a></li>
                <li><a href="#" className="hover:text-white">Case Studies</a></li>
             </ul>
          </div>
          <div>
             <h4 className="text-white font-medium mb-4">Company</h4>
             <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
             </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};