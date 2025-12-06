"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  TrendingUp,
  RefreshCw,
  ArrowRightLeft,
  Calendar,
  Search,
} from "lucide-react";
import {
  getCurrentRates,
  getCurrencyHistory,
  getGoldPrice,
  popularCurrencies,
  ExchangeRateTable,
  CurrencyRateHistory,
} from "@/lib/nbp-api";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function KursyWalutPage() {
  const [rates, setRates] = useState<ExchangeRateTable | null>(null);
  const [goldPrice, setGoldPrice] = useState<{ date: string; price: number } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Converter state
  const [fromCurrency, setFromCurrency] = useState("EUR");
  const [toCurrency, setToCurrency] = useState("PLN");
  const [amount, setAmount] = useState(100);
  const [convertedAmount, setConvertedAmount] = useState<number | null>(null);

  // History state
  const [selectedCurrency, setSelectedCurrency] = useState("EUR");
  const [history, setHistory] = useState<CurrencyRateHistory | null>(null);
  const [historyLoading, setHistoryLoading] = useState(false);

  // Fetch current rates
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const [ratesData, goldData] = await Promise.all([
          getCurrentRates(),
          getGoldPrice(),
        ]);
        setRates(ratesData);
        setGoldPrice(goldData);
        setError(null);
      } catch {
        setError("Nie udało się pobrać kursów walut z NBP");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Fetch history when currency changes
  useEffect(() => {
    const fetchHistory = async () => {
      if (!selectedCurrency) return;

      try {
        setHistoryLoading(true);
        const endDate = new Date().toISOString().split("T")[0];
        const startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 1);
        const startDateStr = startDate.toISOString().split("T")[0];

        const historyData = await getCurrencyHistory(
          selectedCurrency,
          startDateStr,
          endDate
        );
        setHistory(historyData);
      } catch (err) {
        console.error("Failed to fetch history:", err);
      } finally {
        setHistoryLoading(false);
      }
    };

    fetchHistory();
  }, [selectedCurrency]);

  // Convert currency
  useEffect(() => {
    if (!rates) return;

    const fromRate =
      fromCurrency === "PLN"
        ? 1
        : rates.rates.find((r) => r.code === fromCurrency)?.mid || 1;
    const toRate =
      toCurrency === "PLN"
        ? 1
        : rates.rates.find((r) => r.code === toCurrency)?.mid || 1;

    const inPLN = amount * fromRate;
    const converted = inPLN / toRate;
    setConvertedAmount(Math.round(converted * 100) / 100);
  }, [fromCurrency, toCurrency, amount, rates]);

  // Filter rates by search
  const filteredRates = rates?.rates.filter(
    (rate) =>
      rate.currency.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rate.code.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Get popular rates
  const getPopularRates = () => {
    if (!rates) return [];
    return popularCurrencies
      .map((pop) => {
        const rate = rates.rates.find((r) => r.code === pop.code);
        return rate ? { ...rate, flag: pop.flag, name: pop.name } : null;
      })
      .filter(Boolean);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <RefreshCw className="w-8 h-8 animate-spin text-[var(--primary)]" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="btn btn-primary"
        >
          Spróbuj ponownie
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-[var(--primary)]" />
            Kursy Walut NBP
          </h1>
          <p className="text-[var(--muted)]">
            Aktualne kursy z Narodowego Banku Polskiego
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-[var(--muted)]">Data publikacji</p>
          <p className="font-semibold">{rates?.effectiveDate}</p>
        </div>
      </div>

      {/* Currency Converter */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="card gradient-primary text-white"
      >
        <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
          <ArrowRightLeft className="w-5 h-5" />
          Przelicznik walut
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
          <div>
            <label className="block text-sm opacity-80 mb-2">Kwota</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value))}
              aria-label="Kwota do przeliczenia"
              className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white placeholder-white/50 focus:outline-none focus:border-white"
            />
          </div>

          <div>
            <label className="block text-sm opacity-80 mb-2">Z waluty</label>
            <select
              value={fromCurrency}
              onChange={(e) => setFromCurrency(e.target.value)}
              aria-label="Waluta źródłowa"
              className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white"
            >
              <option value="PLN" className="text-black">PLN</option>
              {rates?.rates.map((rate) => (
                <option key={rate.code} value={rate.code} className="text-black">
                  {rate.code}
                </option>
              ))}
            </select>
          </div>

          <div className="flex justify-center">
            <button
              onClick={() => {
                const temp = fromCurrency;
                setFromCurrency(toCurrency);
                setToCurrency(temp);
              }}
              title="Zamień waluty"
              className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center hover:bg-white/30 transition-all"
            >
              <ArrowRightLeft className="w-5 h-5" />
            </button>
          </div>

          <div>
            <label className="block text-sm opacity-80 mb-2">Na walutę</label>
            <select
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              aria-label="Waluta docelowa"
              className="w-full p-3 rounded-xl bg-white/20 border border-white/30 text-white focus:outline-none focus:border-white"
            >
              <option value="PLN" className="text-black">PLN</option>
              {rates?.rates.map((rate) => (
                <option key={rate.code} value={rate.code} className="text-black">
                  {rate.code}
                </option>
              ))}
            </select>
          </div>

          <div className="text-center md:text-left">
            <p className="text-sm opacity-80">Wynik</p>
            <p className="text-3xl font-bold">
              {convertedAmount?.toLocaleString("pl-PL", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}{" "}
              {toCurrency}
            </p>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Popular Currencies */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 card"
        >
          <h2 className="text-xl font-bold mb-6">Popularne waluty</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {getPopularRates().filter((rate): rate is { code: string; currency: string; mid: number; flag: string; name: string } => rate !== null).map((rate) => (
              <div
                key={rate.code}
                onClick={() => setSelectedCurrency(rate.code)}
                className={`p-4 rounded-xl cursor-pointer transition-all ${
                  selectedCurrency === rate.code
                    ? "bg-[var(--primary)] text-white"
                    : "bg-[var(--card-hover)] hover:bg-[var(--border)]"
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{rate.flag}</span>
                  <span className="font-bold">{rate.code}</span>
                </div>
                <p className={`text-2xl font-bold ${
                  selectedCurrency === rate.code ? "" : "text-[var(--primary)]"
                }`}>
                  {rate.mid.toFixed(4)}
                </p>
                <p className={`text-sm ${
                  selectedCurrency === rate.code ? "opacity-80" : "text-[var(--muted)]"
                }`}>
                  PLN
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Gold Price */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card"
        >
          <h2 className="text-xl font-bold mb-4">Cena złota</h2>
          {goldPrice && (
            <div className="text-center py-6">
              <span className="text-4xl">🥇</span>
              <p className="text-3xl font-bold text-yellow-500 mt-4">
                {goldPrice.price.toFixed(2)} PLN
              </p>
              <p className="text-[var(--muted)] text-sm mt-2">za 1 gram</p>
              <p className="text-[var(--muted)] text-xs mt-4">
                Stan na: {goldPrice.date}
              </p>
            </div>
          )}
        </motion.div>
      </div>

      {/* Currency History Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[var(--primary)]" />
            Historia kursu {selectedCurrency}/PLN (ostatni miesiąc)
          </h2>
          {historyLoading && <RefreshCw className="w-5 h-5 animate-spin" />}
        </div>

        {history && history.rates.length > 0 ? (
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={history.rates}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
                <XAxis
                  dataKey="effectiveDate"
                  stroke="var(--muted)"
                  tickFormatter={(date) =>
                    new Date(date).toLocaleDateString("pl-PL", {
                      day: "2-digit",
                      month: "2-digit",
                    })
                  }
                />
                <YAxis
                  stroke="var(--muted)"
                  domain={["auto", "auto"]}
                  tickFormatter={(value) => value.toFixed(4)}
                />
                <Tooltip
                  contentStyle={{
                    background: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "8px",
                  }}
                  labelFormatter={(date) =>
                    new Date(date).toLocaleDateString("pl-PL", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })
                  }
                  formatter={(value: number) => [
                    `${value.toFixed(4)} PLN`,
                    selectedCurrency,
                  ]}
                />
                <Line
                  type="monotone"
                  dataKey="mid"
                  stroke="var(--primary)"
                  strokeWidth={2}
                  dot={false}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <p className="text-center text-[var(--muted)] py-12">
            Brak danych historycznych
          </p>
        )}
      </motion.div>

      {/* All Currencies */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="card"
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold">Wszystkie waluty</h2>
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--muted)]" />
            <input
              type="text"
              placeholder="Szukaj waluty..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="text-left py-3 px-4 font-semibold">Kod</th>
                <th className="text-left py-3 px-4 font-semibold">Waluta</th>
                <th className="text-right py-3 px-4 font-semibold">Kurs (PLN)</th>
              </tr>
            </thead>
            <tbody>
              {filteredRates?.map((rate) => (
                <tr
                  key={rate.code}
                  className="border-b border-[var(--border)] hover:bg-[var(--card-hover)] transition-all cursor-pointer"
                  onClick={() => setSelectedCurrency(rate.code)}
                >
                  <td className="py-3 px-4 font-mono font-bold">{rate.code}</td>
                  <td className="py-3 px-4">{rate.currency}</td>
                  <td className="py-3 px-4 text-right font-mono">
                    {rate.mid.toFixed(4)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
