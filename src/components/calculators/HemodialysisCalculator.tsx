import React, { useState, useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

export default function HemodialysisCalculator() {
  const [monthlyPatients, setMonthlyPatients] = useState(25);
  const [sessionsPerPatient, setSessionsPerPatient] = useState(12);

  const BPJS_TARIFF = 893300;
  const MONTHLY_OPEX = {
    electricity: 15000000,
    medical: 45000000,
    consumables: 75000000,
    maintenance: 10000000
  };

  const calculations = useMemo(() => {
    const monthlyRevenue = monthlyPatients * sessionsPerPatient * BPJS_TARIFF;
    const totalMonthlyOpex = Object.values(MONTHLY_OPEX).reduce((a, b) => a + b, 0);
    const monthlyNetProfit = monthlyRevenue - totalMonthlyOpex;
    const tihamaShare = monthlyNetProfit * 0.6;
    const hospitalShare = monthlyNetProfit * 0.4;

    const annualRevenue = monthlyRevenue * 12;
    const annualOpex = totalMonthlyOpex * 12;
    const annualNetProfit = monthlyNetProfit * 12;
    const annualTihamaShare = tihamaShare * 12;
    const annualHospitalShare = hospitalShare * 12;

    const investmentCost = 800000000; // Estimated investment for equipment
    const roi = (annualNetProfit / investmentCost) * 100;
    const paybackMonths = (investmentCost / monthlyNetProfit);

    return {
      monthlyRevenue,
      totalMonthlyOpex,
      monthlyNetProfit,
      tihamaShare,
      hospitalShare,
      annualRevenue,
      annualOpex,
      annualNetProfit,
      annualTihamaShare,
      annualHospitalShare,
      roi,
      paybackMonths
    };
  }, [monthlyPatients, sessionsPerPatient]);

  const chartData = [
    { name: 'Pendapatan', value: calculations.monthlyRevenue },
    { name: 'OPEX', value: calculations.totalMonthlyOpex },
    { name: 'Keuntungan', value: Math.max(0, calculations.monthlyNetProfit) }
  ];

  const profitData = [
    { name: 'PT Tihama (60%)', value: calculations.tihamaShare },
    { name: 'Rumah Sakit (40%)', value: calculations.hospitalShare }
  ];

  const opexData = [
    { name: 'Listrik', value: MONTHLY_OPEX.electricity },
    { name: 'Jasa Medis', value: MONTHLY_OPEX.medical },
    { name: 'BHP', value: MONTHLY_OPEX.consumables },
    { name: 'Maintenance', value: MONTHLY_OPEX.maintenance }
  ];

  const COLORS = ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'];

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8">
        <h3 className="text-2xl font-bold text-slate-900 mb-2">Hemodialysis (Cuci Darah)</h3>
        <p className="text-slate-600">
          Tarif BPJS: <span className="font-bold text-blue-600">{formatCurrency(BPJS_TARIFF)}</span> per sesi
        </p>
      </div>

      {/* Input Controls */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-3">
            Jumlah Pasien per Bulan
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="10"
              max="50"
              value={monthlyPatients}
              onChange={(e) => setMonthlyPatients(parseInt(e.target.value))}
              className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-2xl font-bold text-blue-600 min-w-12 text-right">{monthlyPatients}</div>
          </div>
          <p className="text-xs text-slate-500 mt-2">Geser untuk mengubah jumlah pasien</p>
        </div>

        <div>
          <label className="block text-sm font-semibold text-slate-900 mb-3">
            Sesi per Pasien per Bulan
          </label>
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="8"
              max="16"
              value={sessionsPerPatient}
              onChange={(e) => setSessionsPerPatient(parseInt(e.target.value))}
              className="flex-1 h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="text-2xl font-bold text-blue-600 min-w-12 text-right">{sessionsPerPatient}</div>
          </div>
          <p className="text-xs text-slate-500 mt-2">Standar: 12 sesi/bulan (3x seminggu)</p>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid md:grid-cols-4 gap-4 mb-12">
        <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-xs text-slate-600 mb-1">Pendapatan Bulanan</p>
          <p className="text-xl font-bold text-blue-600">{formatCurrency(calculations.monthlyRevenue)}</p>
        </div>
        <div className="p-4 bg-red-50 rounded-lg border border-red-200">
          <p className="text-xs text-slate-600 mb-1">OPEX Bulanan</p>
          <p className="text-xl font-bold text-red-600">{formatCurrency(calculations.totalMonthlyOpex)}</p>
        </div>
        <div className="p-4 bg-green-50 rounded-lg border border-green-200">
          <p className="text-xs text-slate-600 mb-1">Keuntungan Bulanan</p>
          <p className="text-xl font-bold text-green-600">{formatCurrency(calculations.monthlyNetProfit)}</p>
        </div>
        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
          <p className="text-xs text-slate-600 mb-1">ROI Tahunan</p>
          <p className="text-xl font-bold text-purple-600">{calculations.roi.toFixed(1)}%</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        {/* Revenue vs OPEX */}
        <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4">Proyeksi Pendapatan & OPEX (Bulanan)</h4>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip formatter={(value: any) => formatCurrency(typeof value === 'number' ? value : 0)} />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Profit Sharing */}
        <div className="p-6 bg-slate-50 rounded-lg border border-slate-200">
          <h4 className="font-bold text-slate-900 mb-4">Bagi Hasil Keuntungan (Bulanan)</h4>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={profitData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: ${formatCurrency(value)}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {profitData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip formatter={(value: any) => formatCurrency(typeof value === 'number' ? value : 0)} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* OPEX Breakdown */}
      <div className="p-6 bg-slate-50 rounded-lg border border-slate-200 mb-12">
        <h4 className="font-bold text-slate-900 mb-4">Rincian OPEX Bulanan</h4>
        <div className="grid md:grid-cols-2 gap-8">
          <div>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={opexData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${formatCurrency(value)}`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {opexData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value: any) => formatCurrency(typeof value === 'number' ? value : 0)} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {opexData.map((item, idx) => (
              <div key={idx} className="p-3 bg-white rounded border border-slate-200">
                <div className="flex justify-between items-center">
                  <span className="font-semibold text-slate-900">{item.name}</span>
                  <span className="text-blue-600 font-bold">{formatCurrency(item.value)}</span>
                </div>
                <div className="w-full bg-slate-200 rounded-full h-2 mt-2">
                  <div
                    className="bg-blue-600 h-2 rounded-full"
                    style={{ width: `${(item.value / calculations.totalMonthlyOpex) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
            <div className="p-3 bg-blue-50 rounded border border-blue-200 font-bold">
              <div className="flex justify-between">
                <span>Total OPEX</span>
                <span className="text-blue-600">{formatCurrency(calculations.totalMonthlyOpex)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Annual Summary */}
      <div className="grid md:grid-cols-2 gap-8 mb-12">
        <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg border border-blue-200">
          <h4 className="font-bold text-slate-900 mb-4">Proyeksi Tahunan</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-700">Pendapatan Tahunan</span>
              <span className="font-bold text-blue-600">{formatCurrency(calculations.annualRevenue)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-700">OPEX Tahunan</span>
              <span className="font-bold text-red-600">{formatCurrency(calculations.annualOpex)}</span>
            </div>
            <div className="border-t border-blue-300 pt-3 flex justify-between">
              <span className="font-bold text-slate-900">Keuntungan Tahunan</span>
              <span className="font-bold text-green-600">{formatCurrency(calculations.annualNetProfit)}</span>
            </div>
          </div>
        </div>

        <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 rounded-lg border border-green-200">
          <h4 className="font-bold text-slate-900 mb-4">Distribusi Keuntungan Tahunan</h4>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-slate-700">PT Tihama (60%)</span>
              <span className="font-bold text-blue-600">{formatCurrency(calculations.annualTihamaShare)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-700">Rumah Sakit (40%)</span>
              <span className="font-bold text-green-600">{formatCurrency(calculations.annualHospitalShare)}</span>
            </div>
            <div className="border-t border-green-300 pt-3 flex justify-between">
              <span className="font-bold text-slate-900">Total Keuntungan</span>
              <span className="font-bold text-slate-900">{formatCurrency(calculations.annualNetProfit)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* ROI & Payback Period */}
      <div className="grid md:grid-cols-2 gap-8">
        <div className="p-6 bg-purple-50 rounded-lg border border-purple-200">
          <h4 className="font-bold text-slate-900 mb-4">Return on Investment (ROI)</h4>
          <div className="text-center">
            <div className="text-4xl font-bold text-purple-600 mb-2">{calculations.roi.toFixed(1)}%</div>
            <p className="text-sm text-slate-600">ROI Tahunan berdasarkan investasi awal Rp 800 juta</p>
          </div>
        </div>

        <div className="p-6 bg-amber-50 rounded-lg border border-amber-200">
          <h4 className="font-bold text-slate-900 mb-4">Payback Period</h4>
          <div className="text-center">
            <div className="text-4xl font-bold text-amber-600 mb-2">{calculations.paybackMonths.toFixed(1)}</div>
            <p className="text-sm text-slate-600">Bulan untuk kembali modal investasi</p>
          </div>
        </div>
      </div>
    </div>
  );
}
