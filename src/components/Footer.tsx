import React from 'react';
import { Mail, Phone, MapPin, Globe } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">T</span>
              </div>
              <div>
                <h3 className="font-bold">TIHAMA</h3>
                <p className="text-xs text-slate-400">Solusi Kesehatan</p>
              </div>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              PT Tihama Karomah Haramain - Mitra terpercaya dalam solusi kesehatan terintegrasi dengan pengalaman 20+ tahun.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold mb-4">Navigasi Cepat</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li><a href="#home" className="hover:text-white transition-colors">Beranda</a></li>
              <li><a href="#company" className="hover:text-white transition-colors">Profil Perusahaan</a></li>
              <li><a href="#market" className="hover:text-white transition-colors">Analisis Pasar</a></li>
              <li><a href="#calculators" className="hover:text-white transition-colors">Kalkulator KSO</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4">Layanan KSO</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>💧 Hemodialysis</li>
              <li>🔬 CT Scan 64 Slices</li>
              <li>📡 C-Arm Stationary</li>
              <li>⚡ ESWL</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold mb-4">Hubungi Kami</h4>
            <div className="space-y-3 text-sm">
              <div className="flex gap-3 items-start">
                <Phone size={18} className="text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-400">Telepon</p>
                  <p className="text-white font-semibold">+62 813 8683 8008</p>
                </div>
              </div>
              <div className="flex gap-3 items-start">
                <Mail size={18} className="text-blue-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-slate-400">Email</p>
                  <p className="text-white font-semibold text-sm break-all">pttihamakaromahharamain@gmail.com</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 py-8 mb-8">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Address */}
            <div className="flex gap-3">
              <MapPin size={20} className="text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-semibold mb-1">Alamat Kantor</h5>
                <p className="text-sm text-slate-400">
                  Jl. Manggis V No. 10<br />
                  Kota Bogor, Jawa Barat<br />
                  Indonesia
                </p>
              </div>
            </div>

            {/* Website */}
            <div className="flex gap-3">
              <Globe size={20} className="text-blue-400 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-semibold mb-1">Website</h5>
                <p className="text-sm text-slate-400">
                  www.tihamakaromahharamain.com
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 pt-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Legal Info */}
            <div>
              <h5 className="font-semibold mb-3">Legalitas</h5>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>✓ PT Tihama Karomah Haramain</li>
                <li>✓ Akta No. 61 (8 April 2021)</li>
                <li>✓ NIB: 1228000442652</li>
                <li>✓ NPWP: 42.105.358.8-426.000</li>
              </ul>
            </div>

            {/* Key Achievements */}
            <div>
              <h5 className="font-semibold mb-3">Pencapaian</h5>
              <ul className="text-xs text-slate-400 space-y-1">
                <li>✓ 20+ Tahun Pengalaman</li>
                <li>✓ 40+ Unit Hemodialisa</li>
                <li>✓ 13 Tahun Kontrak RS Permata</li>
                <li>✓ Mitra PT Kalbe Farma</li>
              </ul>
            </div>

            {/* Disclaimer */}
            <div>
              <h5 className="font-semibold mb-3">Catatan Penting</h5>
              <p className="text-xs text-slate-400">
                Proposal ini merupakan dokumen informasi. Untuk detail lebih lanjut dan negosiasi kontrak, silakan hubungi tim kami secara langsung.
              </p>
            </div>
          </div>

          {/* Copyright */}
          <div className="border-t border-slate-700 pt-6 text-center text-sm text-slate-500">
            <p>© 2024 PT TIHAMA KAROMAH HARAMAIN. Semua hak dilindungi.</p>
            <p className="mt-2">Integrated Strategic Proposal - Solusi Kesehatan Terintegrasi</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
