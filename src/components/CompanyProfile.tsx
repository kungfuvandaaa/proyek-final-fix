import React from 'react';
import { Award, Users, Zap, Target, Shield, BookOpen } from 'lucide-react';

export default function CompanyProfile() {
  const values = [
    {
      icon: Award,
      title: 'KUALITAS',
      description: 'Kemitraan strategis dengan PT Renalmed Tiara (anak perusahaan PT Kalbe Farma Tbk) memastikan penggunaan produk berkualitas tinggi'
    },
    {
      icon: Target,
      title: 'PRESTASI',
      description: 'Mengelola 40 unit hemodialisa di RS Permata Cirebon dengan kontrak 13 tahun, bukti nyata kinerja kami'
    },
    {
      icon: Users,
      title: 'DUKUNGAN',
      description: 'Tim medis dan teknis bersertifikat dengan program pelatihan berkelanjutan untuk staf Anda'
    },
    {
      icon: Shield,
      title: 'KOMITMEN',
      description: 'Berkomitmen mendukung profesi nefrologi dan meningkatkan kualitas hidup pasien gagal ginjal'
    }
  ];

  return (
    <div className="container mx-auto px-4">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Tentang PT Tihama Karomah Haramain
        </h2>
        <p className="text-lg text-slate-600">
          Mitra terpercaya dalam solusi kesehatan terintegrasi dengan pengalaman lebih dari 20 tahun
        </p>
      </div>

      {/* Company Overview */}
      <div className="grid md:grid-cols-2 gap-12 mb-16 items-center">
        <div>
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Profil Perusahaan</h3>
          <div className="space-y-4 text-slate-700">
            <p>
              <strong>Didirikan:</strong> 1997 (sebagai CV Tihama di Bogor, Jawa Barat)
            </p>
            <p>
              <strong>Bentuk Hukum:</strong> Perseroan Terbatas (PT)
            </p>
            <p>
              <strong>Fokus Bisnis:</strong> Penyediaan solusi kesehatan terintegrasi, khususnya pengelolaan unit hemodialisa dan peralatan medis modern
            </p>
            <p>
              <strong>Pengalaman:</strong> 20+ tahun dalam industri kesehatan
            </p>
            <p>
              <strong>Portofolio:</strong> Mengelola 40+ unit hemodialisa di Grup RS Permata dengan kontrak jangka panjang (13 tahun)
            </p>
          </div>

          <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
            <h4 className="font-semibold text-slate-900 mb-3">Legalitas Perusahaan</h4>
            <div className="space-y-2 text-sm text-slate-700">
              <p>✓ Akta Pendirian PT No. 61 (8 April 2021)</p>
              <p>✓ SK Kemenkumham No. AHU-0024630.AH.01.01.TAHUN 2021</p>
              <p>✓ NIB: 1228000442652</p>
              <p>✓ NPWP: 42.105.358.8-426.000</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-4">Founder & Visioner</h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-xl font-bold mb-2">Deni Andrianto</h4>
              <p className="text-blue-100">Founder PT Tihama Karomah Haramain</p>
            </div>
            
            <div className="pt-4 border-t border-blue-400">
              <p className="text-sm text-blue-100 mb-3">
                Dengan pengalaman lebih dari 20 tahun di bidang kesehatan, telah menunjukkan kepemimpinan dan kemampuan dalam mengembangkan perusahaan dari CV kecil menjadi PT yang terpercaya.
              </p>
            </div>

            <div className="pt-4 border-t border-blue-400">
              <h5 className="font-semibold mb-2 text-blue-100">Pendidikan</h5>
              <ul className="text-sm text-blue-100 space-y-1">
                <li>• S1 Teknik & Manajemen Industri - ITN Bandung (1991)</li>
                <li>• Pendidikan Bahasa Arab - Ma'had Alamussunnah Bogor (1994)</li>
                <li>• Pendidikan Muamalah Maliyah - Ust. DR. Erwandi Tarmizi (2014)</li>
              </ul>
            </div>

            <div className="pt-4 border-t border-blue-400">
              <h5 className="font-semibold mb-2 text-blue-100">Pengalaman Profesional</h5>
              <ul className="text-sm text-blue-100 space-y-1">
                <li>• Pendiri CV Tihama / PT Tihama Karomah Haramain</li>
                <li>• Direktur PT Budi Cemerlang Abadi</li>
                <li>• Komisaris Erwandi Tarmizi Associates (ETA)</li>
                <li>• Komisaris & Direktur PT Rumah Produk Indonesia</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Vision & Mission */}
      <div className="grid md:grid-cols-2 gap-8 mb-16">
        <div className="p-8 bg-slate-50 rounded-lg border border-slate-200">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Visi Kami</h3>
          <p className="text-slate-700 leading-relaxed">
            Menjadikan PT Tihama Karomah Haramain sebagai mitra terpercaya dan inovatif dalam menyediakan solusi layanan kesehatan yang komprehensif dan berkualitas bagi masyarakat Indonesia.
          </p>
        </div>

        <div className="p-8 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Misi Kami</h3>
          <ul className="space-y-3 text-slate-700">
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">1.</span>
              <span>Menyediakan layanan unit hemodialisa berstandar tinggi dengan teknologi terkini</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">2.</span>
              <span>Meningkatkan kualitas hidup pasien melalui layanan berorientasi pasien</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">3.</span>
              <span>Membangun kemitraan berkelanjutan untuk memperluas jangkauan layanan</span>
            </li>
            <li className="flex gap-3">
              <span className="text-blue-600 font-bold">4.</span>
              <span>Berkontribusi dalam edukasi kesadaran kesehatan masyarakat</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Core Values */}
      <div className="mb-16">
        <h3 className="text-2xl font-bold text-slate-900 mb-8 text-center">Nilai-Nilai Perusahaan</h3>
        <div className="grid md:grid-cols-2 gap-6">
          {values.map((value, idx) => {
            const Icon = value.icon;
            return (
              <div key={idx} className="p-6 bg-white border border-slate-200 rounded-lg hover:shadow-lg transition-shadow">
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-blue-100 rounded-lg flex-shrink-0">
                    <Icon className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 mb-2">{value.title}</h4>
                    <p className="text-sm text-slate-600">{value.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Portfolio & Clients */}
      <div className="p-8 bg-gradient-to-r from-blue-50 to-slate-50 rounded-lg border border-blue-200">
        <h3 className="text-2xl font-bold text-slate-900 mb-4">Portofolio & Klien Kami</h3>
        <p className="text-slate-700 mb-6">
          Salah satu portofolio kami adalah keberhasilan pengelolaan Unit Hemodialisa di RS Permata Cirebon dan RS HAMORI Subang. Kami memulai kerjasama pada tahun 2016 dengan 6 unit mesin, dan hingga saat ini telah berkembang menjadi 40 unit mesin di Gedung HD Center yang dibangun khusus atas kerjasama dengan pihak rumah sakit.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="p-4 bg-white rounded-lg border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-2">RS PERMATA CIREBON</h4>
            <p className="text-sm text-slate-600">
              Kontrak jangka panjang 13 tahun (1 Desember 2020 - 1 November 2033) mengelola 40 unit hemodialisa
            </p>
          </div>
          <div className="p-4 bg-white rounded-lg border border-slate-200">
            <h4 className="font-bold text-slate-900 mb-2">RS HAMORI SUBANG</h4>
            <p className="text-sm text-slate-600">
              Mitra dalam pengembangan unit hemodialisa dengan standar kualitas tinggi
            </p>
          </div>
        </div>
      </div>

      {/* Why Choose Us */}
      <div className="mt-16 p-8 bg-white border-2 border-blue-600 rounded-lg">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Mengapa Memilih Kami?</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex gap-4">
            <div className="text-blue-600 font-bold text-xl flex-shrink-0">✓</div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-1">Pengalaman Telah Terbukti</h4>
              <p className="text-sm text-slate-600">20+ tahun dalam mengelola unit hemodialisa di berbagai rumah sakit</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-blue-600 font-bold text-xl flex-shrink-0">✓</div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-1">Kualitas Terjamin</h4>
              <p className="text-sm text-slate-600">Bermitra dengan PT Kalbe Farma untuk produk berkualitas tinggi</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-blue-600 font-bold text-xl flex-shrink-0">✓</div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-1">Tim Profesional</h4>
              <p className="text-sm text-slate-600">Tenaga medis dan teknis bersertifikat dan berdedikasi</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-blue-600 font-bold text-xl flex-shrink-0">✓</div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-1">Transparansi Penuh</h4>
              <p className="text-sm text-slate-600">Perhitungan unit cost yang jelas dan dapat diverifikasi</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-blue-600 font-bold text-xl flex-shrink-0">✓</div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-1">Komitmen Jangka Panjang</h4>
              <p className="text-sm text-slate-600">Kemitraan berkelanjutan yang saling menguntungkan</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-blue-600 font-bold text-xl flex-shrink-0">✓</div>
            <div>
              <h4 className="font-semibold text-slate-900 mb-1">Dukungan Berkelanjutan</h4>
              <p className="text-sm text-slate-600">Program pelatihan dan pendampingan untuk staf medis</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
