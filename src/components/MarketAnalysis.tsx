import React, { useState } from 'react';
import { TrendingUp, BarChart3, AlertCircle, Lightbulb, Shield, Zap } from 'lucide-react';

export default function MarketAnalysis() {
  const [activeTab, setActiveTab] = useState('pestel');

  const pestelFactors = [
    {
      icon: AlertCircle,
      title: 'Politik',
      color: 'bg-red-50 border-red-200',
      points: [
        'Kebijakan kesehatan nasional mendukung peningkatan kapasitas rumah sakit tipe C',
        'Regulasi BPJS JKN memberikan kepastian pendapatan melalui tarif INA-CBG\'s',
        'Dukungan pemerintah untuk modernisasi fasilitas kesehatan di daerah'
      ]
    },
    {
      icon: TrendingUp,
      title: 'Ekonomi',
      color: 'bg-green-50 border-green-200',
      points: [
        'Pertumbuhan ekonomi Indonesia mendorong permintaan layanan kesehatan',
        'Penetrasi BPJS mencapai 70% populasi, memberikan stabilitas pendapatan',
        'KSO menjadi model bisnis efisien untuk mengatasi biaya operasional tinggi'
      ]
    },
    {
      icon: Zap,
      title: 'Sosial',
      color: 'bg-blue-50 border-blue-200',
      points: [
        'Prevalensi penyakit ginjal kronis meningkat (3-5% populasi)',
        'Kesadaran masyarakat akan pentingnya pemeriksaan kesehatan preventif meningkat',
        'Preferensi untuk layanan kesehatan berkualitas di rumah sakit terdekat'
      ]
    },
    {
      icon: Lightbulb,
      title: 'Teknologi',
      color: 'bg-purple-50 border-purple-200',
      points: [
        'Teknologi mesin dialisis, CT Scan, C-Arm, ESWL terus berkembang',
        'Sistem manajemen rumah sakit terintegrasi memudahkan tracking dan billing',
        'Telemedicine dan digital health mendukung operasional'
      ]
    },
    {
      icon: Shield,
      title: 'Lingkungan',
      color: 'bg-emerald-50 border-emerald-200',
      points: [
        'Pengelolaan limbah medis sesuai regulasi lingkungan',
        'Efisiensi energi dalam pemilihan peralatan medis modern',
        'Komitmen terhadap sustainability dalam operasional'
      ]
    },
    {
      icon: BarChart3,
      title: 'Hukum',
      color: 'bg-amber-50 border-amber-200',
      points: [
        'Regulasi Permenkes tentang standar pelayanan kesehatan',
        'Persyaratan lisensi dan sertifikasi untuk peralatan dan tenaga kesehatan',
        'Perjanjian KSO sesuai hukum perdata dan regulasi kesehatan'
      ]
    }
  ];

  const swotData = {
    strengths: [
      'Pengalaman 20+ tahun dalam mengelola unit hemodialisa',
      'Track record sukses dengan RS Permata Cirebon (40 unit, 13 tahun)',
      'Kemitraan strategis dengan PT Renalmed Tiara (PT Kalbe Farma)',
      'Tim medis dan teknis profesional bersertifikat',
      'Model KSO transparan dengan perhitungan unit cost jelas',
      'Dukungan berkelanjutan melalui pelatihan staf'
    ],
    weaknesses: [
      'Fokus utama pada hemodialisa, ekspansi layanan masih baru',
      'Ketergantungan pada tarif BPJS yang dapat berubah',
      'Skala operasional terbatas dibanding pemain korporat besar',
      'Keterbatasan modal untuk ekspansi ke kota-kota besar'
    ],
    opportunities: [
      'Permintaan tinggi untuk dialisis dengan prevalensi PGK meningkat',
      'Ekspansi ke CT Scan, C-Arm, ESWL di rumah sakit tipe C',
      'Pertumbuhan rumah sakit swasta membutuhkan mitra operasional',
      'Peluang menjadi provider terpercaya jaringan rumah sakit multi-unit',
      'Digitalisasi layanan kesehatan membuka efisiensi operasional'
    ],
    threats: [
      'Kompetisi dari pemain besar (Kalbe, Kimia Farma) dengan modal lebih besar',
      'Perubahan kebijakan BPJS dapat menurunkan tarif',
      'Fluktuasi biaya operasional (listrik, BHP) tidak terkontrol',
      'Risiko ketergantungan pada SDM terlatih',
      'Perubahan regulasi kesehatan meningkatkan compliance cost'
    ]
  };

  return (
    <div className="container mx-auto px-4">
      {/* Header */}
      <div className="max-w-3xl mx-auto text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
          Analisis Pasar Industri Kesehatan Indonesia
        </h2>
        <p className="text-lg text-slate-600">
          Memahami peluang dan tantangan dalam industri kesehatan modern
        </p>
      </div>

      {/* Market Context */}
      <div className="bg-gradient-to-r from-blue-50 to-slate-50 p-8 rounded-lg border border-blue-200 mb-16">
        <h3 className="text-2xl font-bold text-slate-900 mb-6">Konteks Pasar Saat Ini</h3>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="flex gap-4">
            <div className="text-3xl font-bold text-blue-600">3-5%</div>
            <div>
              <h4 className="font-semibold text-slate-900">Prevalensi PGK</h4>
              <p className="text-sm text-slate-600">Penyakit Ginjal Kronis mempengaruhi 8-12 juta orang Indonesia</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-3xl font-bold text-green-600">10-15%</div>
            <div>
              <h4 className="font-semibold text-slate-900">Pertumbuhan Tahunan</h4>
              <p className="text-sm text-slate-600">Kebutuhan dialisis meningkat setiap tahunnya</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-3xl font-bold text-purple-600">70%</div>
            <div>
              <h4 className="font-semibold text-slate-900">Cakupan BPJS</h4>
              <p className="text-sm text-slate-600">Populasi tertanggung memberikan stabilitas pendapatan</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="text-3xl font-bold text-amber-600">Tinggi</div>
            <div>
              <h4 className="font-semibold text-slate-900">Permintaan Layanan</h4>
              <p className="text-sm text-slate-600">Ketimpangan akses di rumah sakit tipe C</p>
            </div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-4 mb-8 border-b border-slate-200">
        <button
          onClick={() => setActiveTab('pestel')}
          className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
            activeTab === 'pestel'
              ? 'text-blue-600 border-blue-600'
              : 'text-slate-600 border-transparent hover:text-slate-900'
          }`}
        >
          Analisis PESTEL
        </button>
        <button
          onClick={() => setActiveTab('swot')}
          className={`px-6 py-3 font-semibold transition-colors border-b-2 ${
            activeTab === 'swot'
              ? 'text-blue-600 border-blue-600'
              : 'text-slate-600 border-transparent hover:text-slate-900'
          }`}
        >
          Analisis SWOT
        </button>
      </div>

      {/* PESTEL Analysis */}
      {activeTab === 'pestel' && (
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {pestelFactors.map((factor, idx) => {
            const Icon = factor.icon;
            return (
              <div key={idx} className={`p-6 rounded-lg border ${factor.color}`}>
                <div className="flex gap-3 items-start mb-4">
                  <Icon className="text-slate-900 flex-shrink-0" size={28} />
                  <h3 className="text-xl font-bold text-slate-900">{factor.title}</h3>
                </div>
                <ul className="space-y-3">
                  {factor.points.map((point, pidx) => (
                    <li key={pidx} className="flex gap-3 text-sm text-slate-700">
                      <span className="text-blue-600 font-bold flex-shrink-0">•</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      )}

      {/* SWOT Analysis */}
      {activeTab === 'swot' && (
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {/* Strengths */}
          <div className="p-8 bg-green-50 rounded-lg border-2 border-green-300">
            <h3 className="text-2xl font-bold text-green-900 mb-6">Kekuatan (Strengths)</h3>
            <ul className="space-y-3">
              {swotData.strengths.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-slate-700">
                  <span className="text-green-600 font-bold flex-shrink-0">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="p-8 bg-red-50 rounded-lg border-2 border-red-300">
            <h3 className="text-2xl font-bold text-red-900 mb-6">Kelemahan (Weaknesses)</h3>
            <ul className="space-y-3">
              {swotData.weaknesses.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-slate-700">
                  <span className="text-red-600 font-bold flex-shrink-0">⚠</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Opportunities */}
          <div className="p-8 bg-blue-50 rounded-lg border-2 border-blue-300">
            <h3 className="text-2xl font-bold text-blue-900 mb-6">Peluang (Opportunities)</h3>
            <ul className="space-y-3">
              {swotData.opportunities.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-slate-700">
                  <span className="text-blue-600 font-bold flex-shrink-0">★</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Threats */}
          <div className="p-8 bg-amber-50 rounded-lg border-2 border-amber-300">
            <h3 className="text-2xl font-bold text-amber-900 mb-6">Ancaman (Threats)</h3>
            <ul className="space-y-3">
              {swotData.threats.map((item, idx) => (
                <li key={idx} className="flex gap-3 text-slate-700">
                  <span className="text-amber-600 font-bold flex-shrink-0">!</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Key Insights */}
      <div className="bg-gradient-to-r from-slate-900 to-blue-900 text-white p-8 rounded-lg">
        <h3 className="text-2xl font-bold mb-6">Kesimpulan Analisis Pasar</h3>
        <div className="grid md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-semibold mb-3 text-blue-200">Peluang Besar</h4>
            <p className="text-sm text-blue-50">
              Permintaan layanan kesehatan terus meningkat dengan dukungan BPJS yang stabil, menciptakan peluang pertumbuhan signifikan untuk KSO di rumah sakit tipe C.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-blue-200">Keunggulan Kompetitif</h4>
            <p className="text-sm text-blue-50">
              Pengalaman 20+ tahun dan track record sukses memberikan kepercayaan sebagai mitra operasional yang dapat diandalkan dan profesional.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-blue-200">Model Bisnis Efisien</h4>
            <p className="text-sm text-blue-50">
              KSO mengatasi keterbatasan modal rumah sakit sambil memberikan pendapatan stabil melalui sistem bagi hasil yang transparan dan saling menguntungkan.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
