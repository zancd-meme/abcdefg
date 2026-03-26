import React from 'react';
import { Link } from 'react-router-dom';

export default function DemoPage({ title }: { title: string }) {
  return (
    <div className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto min-h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl font-display font-bold mb-4 text-center">{title}</h1>
      <p className="text-xl text-slate-600 dark:text-slate-400 text-center mb-8">
        系统正在建设中... / System under construction.
      </p>
      <Link to="/" className="bg-violet-600 hover:bg-violet-700 text-white px-8 py-3 rounded-lg transition-colors">返回首页</Link>
    </div>
  );
}
