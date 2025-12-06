"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Calculator,
  TrendingUp,
  Percent,
  DollarSign,
  Calendar,
  ArrowRight,
  Info,
  CheckCircle,
  XCircle,
} from "lucide-react";
import {
  pmt,
  npv,
  irr,
  fv,
  roi,
  cagr,
  amortizationSchedule,
  formatCurrency,
  formatPercent,
  AmortizationRow,
} from "@/lib/financial";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

type CalculatorType = "kredyt" | "npv" | "irr" | "lokata" | "roi" | "cagr";

interface CalculatorConfig {
  id: CalculatorType;
  name: string;
  icon: React.ReactNode;
  description: string;
  color: string;
}

const calculators: CalculatorConfig[] = [
  {
    id: "kredyt",
    name: "Kalkulator kredytu",
    icon: <DollarSign className="w-6 h-6" />,
    description: "Oblicz ratę kredytu i harmonogram spłat",
    color: "bg-blue-100 dark:bg-blue-900/30 text-blue-500",
  },
  {
    id: "npv",
    name: "NPV",
    icon: <TrendingUp className="w-6 h-6" />,
    description: "Wartość bieżąca netto inwestycji",
    color: "bg-green-100 dark:bg-green-900/30 text-green-500",
  },
  {
    id: "irr",
    name: "IRR",
    icon: <Percent className="w-6 h-6" />,
    description: "Wewnętrzna stopa zwrotu",
    color: "bg-purple-100 dark:bg-purple-900/30 text-purple-500",
  },
  {
    id: "lokata",
    name: "Kalkulator lokaty",
    icon: <Calendar className="w-6 h-6" />,
    description: "Oblicz zysk z lokaty bankowej",
    color: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-500",
  },
  {
    id: "roi",
    name: "ROI",
    icon: <TrendingUp className="w-6 h-6" />,
    description: "Zwrot z inwestycji",
    color: "bg-orange-100 dark:bg-orange-900/30 text-orange-500",
  },
  {
    id: "cagr",
    name: "CAGR",
    icon: <TrendingUp className="w-6 h-6" />,
    description: "Średnioroczny wzrost",
    color: "bg-pink-100 dark:bg-pink-900/30 text-pink-500",
  },
];

export default function KalkulatoryPage() {
  const [activeCalc, setActiveCalc] = useState<CalculatorType | null>(null);

  // Kredyt state
  const [loanAmount, setLoanAmount] = useState(300000);
  const [loanRate, setLoanRate] = useState(7.5);
  const [loanYears, setLoanYears] = useState(25);
  const [loanResult, setLoanResult] = useState<{
    payment: number;
    totalInterest: number;
    totalPayment: number;
    schedule: AmortizationRow[];
  } | null>(null);

  // NPV state
  const [npvRate, setNpvRate] = useState(10);
  const [npvCashflows, setNpvCashflows] = useState("-100000,30000,35000,40000,45000");
  const [npvResult, setNpvResult] = useState<number | null>(null);

  // IRR state
  const [irrCashflows, setIrrCashflows] = useState("-100000,30000,35000,40000,45000");
  const [irrResult, setIrrResult] = useState<number | null>(null);

  // Lokata state
  const [depositAmount, setDepositAmount] = useState(10000);
  const [depositRate, setDepositRate] = useState(5);
  const [depositMonths, setDepositMonths] = useState(12);
  const [depositResult, setDepositResult] = useState<{
    finalAmount: number;
    interest: number;
    tax: number;
    netInterest: number;
  } | null>(null);

  // ROI state
  const [roiGain, setRoiGain] = useState(15000);
  const [roiCost, setRoiCost] = useState(10000);
  const [roiResult, setRoiResult] = useState<number | null>(null);

  // CAGR state
  const [cagrBegin, setCagrBegin] = useState(10000);
  const [cagrEnd, setCagrEnd] = useState(25000);
  const [cagrYears, setCagrYears] = useState(5);
  const [cagrResult, setCagrResult] = useState<number | null>(null);

  const calculateLoan = () => {
    const monthlyRate = loanRate / 100 / 12;
    const months = loanYears * 12;
    const payment = -pmt(monthlyRate, months, loanAmount);
    const totalPayment = payment * months;
    const totalInterest = totalPayment - loanAmount;
    const schedule = amortizationSchedule(loanAmount, loanRate / 100, loanYears);

    setLoanResult({
      payment,
      totalInterest,
      totalPayment,
      schedule,
    });
  };

  const calculateNPV = () => {
    const cashflows = npvCashflows.split(",").map((c) => parseFloat(c.trim()));
    const result = npv(npvRate / 100, cashflows);
    setNpvResult(result);
  };

  const calculateIRR = () => {
    const cashflows = irrCashflows.split(",").map((c) => parseFloat(c.trim()));
    const result = irr(cashflows);
    setIrrResult(result * 100);
  };

  const calculateDeposit = () => {
    const rate = depositRate / 100;
    const finalAmount = fv(rate / 12, depositMonths, 0, -depositAmount);
    const grossInterest = finalAmount - depositAmount;
    const tax = grossInterest * 0.19; // 19% Belka tax
    const netInterest = grossInterest - tax;

    setDepositResult({
      finalAmount: depositAmount + netInterest,
      interest: grossInterest,
      tax,
      netInterest,
    });
  };

  const calculateROI = () => {
    const result = roi(roiGain, roiCost);
    setRoiResult(result);
  };

  const calculateCAGR = () => {
    const result = cagr(cagrBegin, cagrEnd, cagrYears);
    setCagrResult(result);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <Calculator className="w-8 h-8 text-[var(--primary)]" />
          Kalkulatory Finansowe
        </h1>
        <p className="text-[var(--muted)]">
          Narzędzia do obliczeń finansowych i analizy inwestycji
        </p>
      </div>

      {/* Calculator Selection */}
      {!activeCalc && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {calculators.map((calc) => (
            <div
              key={calc.id}
              onClick={() => setActiveCalc(calc.id)}
              className="card cursor-pointer hover:transform hover:scale-[1.02] transition-all"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${calc.color}`}>
                  {calc.icon}
                </div>
                <div>
                  <h2 className="text-xl font-bold">{calc.name}</h2>
                  <p className="text-[var(--muted)] text-sm">{calc.description}</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-[var(--muted)]" />
            </div>
          ))}
        </motion.div>
      )}

      {/* Back Button */}
      {activeCalc && (
        <button
          onClick={() => setActiveCalc(null)}
          className="btn btn-outline mb-6"
        >
          ← Powrót do listy
        </button>
      )}

      {/* Kredyt Calculator */}
      {activeCalc === "kredyt" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6"
        >
          <div className="card">
            <h2 className="text-xl font-bold mb-6">Kalkulator kredytu hipotecznego</h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Kwota kredytu (PLN)
                </label>
                <input
                  type="number"
                  value={loanAmount}
                  onChange={(e) => setLoanAmount(Number(e.target.value))}
                  aria-label="Kwota kredytu w PLN"
                  className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Oprocentowanie roczne (%)
                </label>
                <input
                  type="number"
                  step="0.1"
                  value={loanRate}
                  onChange={(e) => setLoanRate(Number(e.target.value))}
                  aria-label="Oprocentowanie roczne w procentach"
                  className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Okres kredytowania (lata)
                </label>
                <input
                  type="number"
                  value={loanYears}
                  onChange={(e) => setLoanYears(Number(e.target.value))}
                  aria-label="Okres kredytowania w latach"
                  className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
                />
              </div>

              <button onClick={calculateLoan} className="btn btn-primary w-full">
                Oblicz
              </button>
            </div>

            {loanResult && (
              <div className="mt-6 p-4 rounded-xl bg-[var(--card-hover)]">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-[var(--muted)]">Rata miesięczna</p>
                    <p className="text-2xl font-bold text-[var(--primary)]">
                      {formatCurrency(loanResult.payment)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--muted)]">Suma odsetek</p>
                    <p className="text-xl font-bold">
                      {formatCurrency(loanResult.totalInterest)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--muted)]">Całkowita spłata</p>
                    <p className="text-xl font-bold">
                      {formatCurrency(loanResult.totalPayment)}
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-[var(--muted)]">Liczba rat</p>
                    <p className="text-xl font-bold">{loanYears * 12}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Amortization Chart */}
          {loanResult && (
            <div className="card">
              <h3 className="text-lg font-bold mb-4">Struktura spłaty w czasie</h3>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={loanResult.schedule.filter((_, i) => i % 12 === 0).slice(0, 25)}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                    <XAxis
                      dataKey="period"
                      tickFormatter={(v) => `Rok ${Math.ceil(v / 12)}`}
                      stroke="var(--muted)"
                    />
                    <YAxis stroke="var(--muted)" />
                    <Tooltip
                      contentStyle={{
                        background: "var(--card)",
                        border: "1px solid var(--border)",
                        borderRadius: "8px",
                      }}
                      formatter={(value: number) => formatCurrency(value)}
                    />
                    <Legend />
                    <Bar dataKey="principal" name="Kapitał" fill="var(--primary)" stackId="a" />
                    <Bar dataKey="interest" name="Odsetki" fill="var(--accent)" stackId="a" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* NPV Calculator */}
      {activeCalc === "npv" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card max-w-2xl"
        >
          <h2 className="text-xl font-bold mb-6">NPV - Wartość bieżąca netto</h2>

          <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 mb-6 flex items-start gap-3">
            <Info className="w-5 h-5 text-blue-500 mt-0.5" />
            <div className="text-sm text-blue-700 dark:text-blue-300">
              <p className="font-medium mb-1">Wzór: NPV = Σ (CFt / (1+r)^t)</p>
              <p>Wpisz przepływy pieniężne oddzielone przecinkami. Pierwszy przepływ to zwykle nakład początkowy (ujemny).</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Stopa dyskontowa (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={npvRate}
                onChange={(e) => setNpvRate(Number(e.target.value))}
                aria-label="Stopa dyskontowa w procentach"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Przepływy pieniężne (CF0, CF1, CF2, ...)
              </label>
              <input
                type="text"
                value={npvCashflows}
                onChange={(e) => setNpvCashflows(e.target.value)}
                placeholder="-100000, 30000, 35000, 40000, 45000"
                aria-label="Przepływy pieniężne NPV, oddzielone przecinkami"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <button onClick={calculateNPV} className="btn btn-primary w-full">
              Oblicz NPV
            </button>
          </div>

          {npvResult !== null && (
            <div className="mt-6 p-6 rounded-xl bg-[var(--card-hover)] text-center">
              <p className="text-sm text-[var(--muted)] mb-2">NPV projektu</p>
              <p className={`text-3xl font-bold ${npvResult >= 0 ? "text-green-500" : "text-red-500"}`}>
                {formatCurrency(npvResult)}
              </p>
              <p className="text-sm text-[var(--muted)] mt-4 flex items-center justify-center gap-2">
                {npvResult >= 0
                  ? <><CheckCircle className="w-4 h-4 text-green-500" /> Projekt jest opłacalny (NPV &gt; 0)</>
                  : <><XCircle className="w-4 h-4 text-red-500" /> Projekt nie jest opłacalny (NPV &lt; 0)</>}
              </p>
            </div>
          )}
        </motion.div>
      )}

      {/* IRR Calculator */}
      {activeCalc === "irr" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card max-w-2xl"
        >
          <h2 className="text-xl font-bold mb-6">IRR - Wewnętrzna stopa zwrotu</h2>

          <div className="p-4 rounded-xl bg-purple-50 dark:bg-purple-900/20 mb-6 flex items-start gap-3">
            <Info className="w-5 h-5 text-purple-500 mt-0.5" />
            <div className="text-sm text-purple-700 dark:text-purple-300">
              <p className="font-medium mb-1">IRR to stopa dyskontowa, przy której NPV = 0</p>
              <p>Pozwala porównać rentowność różnych projektów inwestycyjnych.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Przepływy pieniężne (CF0, CF1, CF2, ...)
              </label>
              <input
                type="text"
                value={irrCashflows}
                onChange={(e) => setIrrCashflows(e.target.value)}
                placeholder="-100000, 30000, 35000, 40000, 45000"
                aria-label="Przepływy pieniężne IRR, oddzielone przecinkami"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <button onClick={calculateIRR} className="btn btn-primary w-full">
              Oblicz IRR
            </button>
          </div>

          {irrResult !== null && (
            <div className="mt-6 p-6 rounded-xl bg-[var(--card-hover)] text-center">
              <p className="text-sm text-[var(--muted)] mb-2">Wewnętrzna stopa zwrotu</p>
              <p className="text-3xl font-bold text-[var(--primary)]">
                {formatPercent(irrResult)}
              </p>
              <p className="text-sm text-[var(--muted)] mt-4">
                Projekt jest opłacalny, jeśli IRR &gt; koszt kapitału
              </p>
            </div>
          )}
        </motion.div>
      )}

      {/* Lokata Calculator */}
      {activeCalc === "lokata" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card max-w-2xl"
        >
          <h2 className="text-xl font-bold mb-6">Kalkulator lokaty bankowej</h2>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Kwota lokaty (PLN)
              </label>
              <input
                type="number"
                value={depositAmount}
                onChange={(e) => setDepositAmount(Number(e.target.value))}
                aria-label="Kwota lokaty w PLN"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Oprocentowanie roczne (%)
              </label>
              <input
                type="number"
                step="0.1"
                value={depositRate}
                onChange={(e) => setDepositRate(Number(e.target.value))}
                aria-label="Oprocentowanie roczne lokaty w procentach"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Okres lokaty (miesiące)
              </label>
              <input
                type="number"
                value={depositMonths}
                onChange={(e) => setDepositMonths(Number(e.target.value))}
                aria-label="Okres lokaty w miesiącach"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <button onClick={calculateDeposit} className="btn btn-primary w-full">
              Oblicz zysk
            </button>
          </div>

          {depositResult && (
            <div className="mt-6 p-4 rounded-xl bg-[var(--card-hover)]">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-[var(--muted)]">Odsetki brutto</p>
                  <p className="text-xl font-bold">{formatCurrency(depositResult.interest)}</p>
                </div>
                <div>
                  <p className="text-sm text-[var(--muted)]">Podatek (19%)</p>
                  <p className="text-xl font-bold text-red-500">
                    -{formatCurrency(depositResult.tax)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[var(--muted)]">Odsetki netto</p>
                  <p className="text-xl font-bold text-green-500">
                    {formatCurrency(depositResult.netInterest)}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-[var(--muted)]">Kwota końcowa</p>
                  <p className="text-xl font-bold text-[var(--primary)]">
                    {formatCurrency(depositResult.finalAmount)}
                  </p>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      )}

      {/* ROI Calculator */}
      {activeCalc === "roi" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card max-w-2xl"
        >
          <h2 className="text-xl font-bold mb-6">ROI - Zwrot z inwestycji</h2>

          <div className="p-4 rounded-xl bg-orange-50 dark:bg-orange-900/20 mb-6 flex items-start gap-3">
            <Info className="w-5 h-5 text-orange-500 mt-0.5" />
            <div className="text-sm text-orange-700 dark:text-orange-300">
              <p className="font-medium mb-1">Wzór: ROI = ((Zysk - Koszt) / Koszt) × 100%</p>
              <p>Mierzy procentowy zwrot z poniesionych nakładów.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Wartość końcowa / przychód (PLN)
              </label>
              <input
                type="number"
                value={roiGain}
                onChange={(e) => setRoiGain(Number(e.target.value))}
                aria-label="Wartość końcowa lub przychód w PLN"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Koszt inwestycji (PLN)
              </label>
              <input
                type="number"
                value={roiCost}
                onChange={(e) => setRoiCost(Number(e.target.value))}
                aria-label="Koszt inwestycji w PLN"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <button onClick={calculateROI} className="btn btn-primary w-full">
              Oblicz ROI
            </button>
          </div>

          {roiResult !== null && (
            <div className="mt-6 p-6 rounded-xl bg-[var(--card-hover)] text-center">
              <p className="text-sm text-[var(--muted)] mb-2">Zwrot z inwestycji (ROI)</p>
              <p className={`text-3xl font-bold ${roiResult >= 0 ? "text-green-500" : "text-red-500"}`}>
                {formatPercent(roiResult)}
              </p>
            </div>
          )}
        </motion.div>
      )}

      {/* CAGR Calculator */}
      {activeCalc === "cagr" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="card max-w-2xl"
        >
          <h2 className="text-xl font-bold mb-6">CAGR - Średnioroczna stopa wzrostu</h2>

          <div className="p-4 rounded-xl bg-pink-50 dark:bg-pink-900/20 mb-6 flex items-start gap-3">
            <Info className="w-5 h-5 text-pink-500 mt-0.5" />
            <div className="text-sm text-pink-700 dark:text-pink-300">
              <p className="font-medium mb-1">Wzór: CAGR = (Vf/Vi)^(1/n) - 1</p>
              <p>Pokazuje uśrednioną roczną stopę wzrostu przez cały okres.</p>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Wartość początkowa (PLN)
              </label>
              <input
                type="number"
                value={cagrBegin}
                onChange={(e) => setCagrBegin(Number(e.target.value))}
                aria-label="Wartość początkowa w PLN"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Wartość końcowa (PLN)
              </label>
              <input
                type="number"
                value={cagrEnd}
                onChange={(e) => setCagrEnd(Number(e.target.value))}
                aria-label="Wartość końcowa w PLN"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">
                Liczba lat
              </label>
              <input
                type="number"
                value={cagrYears}
                onChange={(e) => setCagrYears(Number(e.target.value))}
                aria-label="Liczba lat"
                className="w-full p-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
              />
            </div>

            <button onClick={calculateCAGR} className="btn btn-primary w-full">
              Oblicz CAGR
            </button>
          </div>

          {cagrResult !== null && (
            <div className="mt-6 p-6 rounded-xl bg-[var(--card-hover)] text-center">
              <p className="text-sm text-[var(--muted)] mb-2">Średnioroczna stopa wzrostu</p>
              <p className={`text-3xl font-bold ${cagrResult >= 0 ? "text-green-500" : "text-red-500"}`}>
                {formatPercent(cagrResult)}
              </p>
              <p className="text-sm text-[var(--muted)] mt-4">
                rocznie przez {cagrYears} lat
              </p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
