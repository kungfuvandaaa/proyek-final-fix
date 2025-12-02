import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import CompanyProfile from '@/components/CompanyProfile';
import MarketAnalysis from '@/components/MarketAnalysis';
import KSOCalculators from '@/components/KSOCalculators';
import Footer from '@/components/Footer';

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 via-blue-50 to-slate-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-sm font-bold text-slate-900">TIHAMA</h1>
                <p className="text-xs text-slate-500">Solusi Kesehatan</p>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              <button
                onClick={() => scrollToSection('home')}
                className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
              >
                Beranda
              </button>
              <button
                onClick={() => scrollToSection('company')}
                className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
              >
                Profil
              </button>
              <button
                onClick={() => scrollToSection('market')}
                className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
              >
                Analisis Pasar
              </button>
              <button
                onClick={() => scrollToSection('calculators')}
                className="text-sm font-medium text-slate-700 hover:text-blue-600 transition-colors"
              >
                Kalkulator KSO
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-slate-100 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden mt-4 pt-4 border-t border-slate-200 space-y-3">
              <button
                onClick={() => scrollToSection('home')}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 rounded-lg transition-colors"
              >
                Beranda
              </button>
              <button
                onClick={() => scrollToSection('company')}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 rounded-lg transition-colors"
              >
                Profil Perusahaan
              </button>
              <button
                onClick={() => scrollToSection('market')}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 rounded-lg transition-colors"
              >
                Analisis Pasar
              </button>
              <button
                onClick={() => scrollToSection('calculators')}
                className="block w-full text-left px-4 py-2 text-sm font-medium text-slate-700 hover:bg-blue-50 rounded-lg transition-colors"
              >
                Kalkulator KSO
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 via-transparent to-blue-600/5"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="mb-6 inline-flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse"></span>
              Solusi Kesehatan Terintegrasi
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Proposal Kerjasama Operasional
              <span className="block text-blue-600 mt-2">Rumah Sakit Tipe C</span>
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-8 leading-relaxed">
              Tingkatkan kapasitas layanan kesehatan Anda dengan solusi hemodialisa, CT Scan 64 Slices, C-Arm Stationary, dan ESWL yang terintegrasi dan menguntungkan.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button
                onClick={() => scrollToSection('calculators')}
                className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
              >
                Lihat Kalkulator KSO
              </button>
              <button
                onClick={() => scrollToSection('company')}
                className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-lg border-2 border-blue-600 hover:bg-blue-50 transition-colors"
              >
                Pelajari Profil Kami
              </button>
            </div>

            {/* Key Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-slate-200">
              <div className="py-4">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">20+</div>
                <p className="text-sm text-slate-600 mt-1">Tahun Pengalaman</p>
              </div>
              <div className="py-4">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">40+</div>
                <p className="text-sm text-slate-600 mt-1">Unit Hemodialisa</p>
              </div>
              <div className="py-4">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">4</div>
                <p className="text-sm text-slate-600 mt-1">Layanan KSO</p>
              </div>
              <div className="py-4">
                <div className="text-2xl md:text-3xl font-bold text-blue-600">13</div>
                <p className="text-sm text-slate-600 mt-1">Tahun Kontrak</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Profile Section */}
      <section id="company" className="py-20 md:py-32 bg-white">
        <CompanyProfile />
      </section>

      {/* Market Analysis Section */}
      <section id="market" className="py-20 md:py-32 bg-gradient-to-b from-slate-50 to-white">
        <MarketAnalysis />
      </section>

      {/* KSO Calculators Section */}
      <section id="calculators" className="py-20 md:py-32 bg-white">
        <KSOCalculators />
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
