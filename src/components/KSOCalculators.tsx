import React, { useState } from 'react';
import { Calculator, TrendingUp, DollarSign, Users } from 'lucide-react';
import HemodialysisCalculator from './calculators/HemodialysisCalculator';
import CTScanCalculator from './calculators/CTScanCalculator';
import CarmCalculator from './calculators/CarmCalculator';
import ESWLCalculator from './calculators/ESWLCalculator';

export default function KSOCalculators() {
  const [activeService, setActiveService] = useState('hemodialysis');

  const services = [
    {
      id: 'hemodialysis',
      name: 'Hemodialysis',
      label: 'Cuci Darah',
      icon: '💧',
      color: 'from-blue-600 to-blue-800'
    },
    {
      id: 'ct_scan',
      name: 'CT Scan 64 Slices',
      label: 'Imaging',
      icon: '🔬',
      color: 'from-purple-600 to-purple-800'
    },
    {
      id: 'c_arm',
      name: 'C-Arm Stationary',
      label: 'Fluoroskopi',
      icon: '📡',
      color: 'from-green-600 to-green-800'
    },
    {
      id: 'eswl',
      name: 'ESWL',
      label: 'Lithotripsy',
      icon: '⚡',
      color: 'from-amber-600 to-amber-800'
    }
  ];

  return (
    <div className="container mx-auto px-4">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Kalkulator KSO Interaktif
        </h2>
        <p className="text-lg text-slate-600">
          Hitung ROI, OPEX, dan proyeksi keuntungan untuk setiap layanan KSO
        </p>
      </div>

      {/* Service Tabs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => setActiveService(service.id)}
            className={`p-4 rounded-lg border-2 transition-all ${
              activeService === service.id
                ? `bg-gradient-to-br ${service.color} text-white border-current shadow-lg`
                : 'bg-white text-slate-900 border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="text-3xl mb-2">{service.icon}</div>
            <h3 className="font-bold text-sm">{service.label}</h3>
            <p className="text-xs opacity-75">{service.name}</p>
          </button>
        ))}
      </div>

      {/* Calculator Content */}
      <div className="bg-white rounded-lg border border-slate-200 shadow-lg overflow-hidden">
        {activeService === 'hemodialysis' && <HemodialysisCalculator />}
        {activeService === 'ct_scan' && <CTScanCalculator />}
        {activeService === 'c_arm' && <CarmCalculator />}
        {activeService === 'eswl' && <ESWLCalculator />}
      </div>

      {/* Key Information */}
      <div className="mt-16 grid md:grid-cols-3 gap-6">
        <div className="p-6 bg-blue-50 rounded-lg border border-blue-200">
          <div className="flex gap-3 items-start">
            <Calculator className="text-blue-600 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Cara Menggunakan Kalkulator</h3>
              <p className="text-sm text-slate-700">
                Masukkan jumlah pasien/prosedur per bulan untuk melihat proyeksi pendapatan, biaya operasional, dan keuntungan bersih secara real-time.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-green-50 rounded-lg border border-green-200">
          <div className="flex gap-3 items-start">
            <TrendingUp className="text-green-600 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Sistem Bagi Hasil</h3>
              <p className="text-sm text-slate-700">
                Keuntungan bersih dibagi 60% untuk PT Tihama dan 40% untuk Rumah Sakit, transparan dan dapat diverifikasi.
              </p>
            </div>
          </div>
        </div>

        <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
          <div className="flex gap-3 items-start">
            <DollarSign className="text-purple-600 flex-shrink-0 mt-1" size={24} />
            <div>
              <h3 className="font-bold text-slate-900 mb-2">Tarif BPJS Tipe C</h3>
              <p className="text-sm text-slate-700">
                Semua perhitungan menggunakan tarif INA-CBG's resmi untuk Rumah Sakit Tipe C yang berlaku saat ini.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Important Notes */}
      <div className="mt-12 p-6 bg-amber-50 border-l-4 border-amber-500 rounded-lg">
        <h3 className="font-bold text-slate-900 mb-3">Catatan Penting</h3>
        <ul className="space-y-2 text-sm text-slate-700">
          <li>• Perhitungan ini berdasarkan asumsi tarif BPJS INA-CBG's Tipe C yang berlaku saat ini</li>
          <li>• OPEX adalah estimasi berdasarkan standar industri dan dapat disesuaikan dengan kondisi lokal</li>
          <li>• ROI dihitung berdasarkan skenario volume pasien/prosedur yang dapat disesuaikan</li>
          <li>• Untuk detail lebih lanjut dan negosiasi kontrak, silakan hubungi tim kami</li>
        </ul>
      </div>
    </div>
  );
}
