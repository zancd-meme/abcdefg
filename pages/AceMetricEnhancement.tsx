import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import InteractiveDemo from '../components/InteractiveDemo';

export default function AceMetricEnhancement() {
  return (
    <div className="min-h-screen bg-[#0B0F19]">
      {/* Navigation Bar */}
      <div className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F19]/80 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Link to="/capabilities/ace-experience" className="flex items-center text-slate-400 hover:text-white transition-colors group">
            <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">返回 ACE 动态工程体验中心</span>
          </Link>
        </div>
      </div>

      <div className="pt-16">
        <InteractiveDemo />
      </div>
    </div>
  );
}
