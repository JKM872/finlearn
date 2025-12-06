"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  PieChart,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Wallet,
  BarChart3,
  RefreshCw,
  Info,
  CheckCircle,
  Clock,
  Target,
  Zap,
  Radio,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useStore } from "@/lib/store";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart as RechartsPie,
  Pie,
  Cell,
  AreaChart,
  Area,
} from "recharts";
import {
  getAllGPWStocks,
  getGPWIndices,
  getGPWHistory,
  getMarketStatus,
  isMarketOpen,
  type GPWStock,
  type GPWIndex,
  type GPWHistoricalData,
} from "@/lib/gpw-api";

// Typy dla symulatora
interface Stock {
  symbol: string;
  name: string;
  price: number;
  open: number;
  high: number;
  low: number;
  change: number;
  changePercent: number;
  volume: number;
  sector: string;
  lastUpdate: string;
  isRealData: boolean;
}

interface PortfolioPosition {
  symbol: string;
  name: string;
  shares: number;
  avgPrice: number;
  currentPrice: number;
}

interface Transaction {
  id: string;
  type: "buy" | "sell";
  symbol: string;
  shares: number;
  price: number;
  total: number;
  date: string;
}

// Początkowe wartości
const INITIAL_CASH = 100000;

// Kolory dla sektorów
const sectorColors: { [key: string]: string } = {
  "Energia": "#f59e0b",
  "Banki": "#3b82f6",
  "Ubezpieczenia": "#8b5cf6",
  "Gaming": "#ef4444",
  "Handel": "#10b981",
  "E-commerce": "#ec4899",
  "Surowce": "#6366f1",
  "Odzież": "#f97316",
  "Media": "#14b8a6",
  "Górnictwo": "#78716c",
  "Telekomunikacja": "#06b6d4",
  "Finanse": "#a855f7",
  "IT": "#22c55e",
  "Budownictwo": "#eab308",
};

// Konwersja danych z API do formatu symulatora
function gpwStockToStock(gpwStock: GPWStock): Stock {
  return {
    symbol: gpwStock.symbol,
    name: gpwStock.name,
    price: gpwStock.price,
    open: gpwStock.open,
    high: gpwStock.high,
    low: gpwStock.low,
    change: gpwStock.change,
    changePercent: gpwStock.changePercent,
    volume: gpwStock.volume,
    sector: gpwStock.sector,
    lastUpdate: gpwStock.lastUpdate,
    isRealData: true,
  };
}

export default function SymulatorPage() {
  const { addXP } = useStore();
  const [stocks, setStocks] = useState<Stock[]>([]);
  const [indices, setIndices] = useState<GPWIndex[]>([]);
  const [cash, setCash] = useState(INITIAL_CASH);
  const [portfolio, setPortfolio] = useState<PortfolioPosition[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [selectedStock, setSelectedStock] = useState<Stock | null>(null);
  const [selectedStockHistory, setSelectedStockHistory] = useState<GPWHistoricalData[]>([]);
  const [orderType, setOrderType] = useState<"buy" | "sell">("buy");
  const [shares, setShares] = useState("");
  const [showSuccess, setShowSuccess] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [priceHistory, setPriceHistory] = useState<{ time: string; [key: string]: number | string }[]>([]);
  const [activeTab, setActiveTab] = useState<"market" | "portfolio" | "history" | "indices">("market");
  const [sortBy, setSortBy] = useState<"symbol" | "change" | "volume">("symbol");
  const [filterSector, setFilterSector] = useState<string>("all");
  const [isLoading, setIsLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);
  const [lastRefresh, setLastRefresh] = useState<Date>(new Date());
  const [marketStatus, setMarketStatus] = useState(getMarketStatus());

  // Pobierz dane z API przy starcie
  const fetchStockData = useCallback(async () => {
    try {
      const [stocksData, indicesData] = await Promise.all([
        getAllGPWStocks(),
        getGPWIndices(),
      ]);
      
      if (stocksData.length > 0) {
        setStocks(stocksData.map(gpwStockToStock));
        setIsLive(true);
      }
      
      if (indicesData.length > 0) {
        setIndices(indicesData);
      }
      
      setLastRefresh(new Date());
      setMarketStatus(getMarketStatus());
    } catch (error) {
      console.error('Error fetching stock data:', error);
      setIsLive(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Inicjalne pobranie danych
  useEffect(() => {
    fetchStockData();
  }, [fetchStockData]);

  // Odświeżanie danych co 5 minut gdy giełda otwarta
  useEffect(() => {
    const interval = setInterval(() => {
      if (isMarketOpen()) {
        fetchStockData();
      }
      setMarketStatus(getMarketStatus());
    }, 5 * 60 * 1000);

    return () => clearInterval(interval);
  }, [fetchStockData]);

  // Symulacja drobnych zmian cen dla efektu "live" (gdy giełda zamknięta)
  useEffect(() => {
    if (isMarketOpen()) return; // Nie symuluj gdy giełda otwarta
    
    const interval = setInterval(() => {
      setStocks((prev) =>
        prev.map((stock) => {
          const volatility = stock.symbol === "CDR" ? 0.003 : 0.0015;
          const change = (Math.random() - 0.5) * 2 * volatility * stock.price;
          const newPrice = Math.max(0.01, stock.price + change);
          const totalChange = newPrice - stock.open;
          return {
            ...stock,
            price: parseFloat(newPrice.toFixed(2)),
            change: parseFloat(totalChange.toFixed(2)),
            changePercent: parseFloat(((totalChange / stock.open) * 100).toFixed(2)),
            isRealData: false,
          };
        })
      );
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  // Pobierz historię dla wybranej spółki
  useEffect(() => {
    if (selectedStock) {
      getGPWHistory(selectedStock.symbol, 30).then(setSelectedStockHistory);
    }
  }, [selectedStock]);

  // Aktualizacja historii cen dla wykresu
  useEffect(() => {
    if (stocks.length === 0) return;
    
    const now = new Date().toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" });
    const dataPoint: { time: string; [key: string]: number | string } = { time: now };
    stocks.slice(0, 5).forEach((s) => {
      dataPoint[s.symbol] = s.price;
    });
    setPriceHistory((prev) => [...prev.slice(-20), dataPoint]);
  }, [stocks]);

  // Aktualizacja cen w portfolio
  useEffect(() => {
    setPortfolio((prev) =>
      prev.map((pos) => {
        const currentStock = stocks.find((s) => s.symbol === pos.symbol);
        return currentStock
          ? { ...pos, currentPrice: currentStock.price }
          : pos;
      })
    );
  }, [stocks]);

  // Obliczenia portfolio
  const portfolioValue = portfolio.reduce(
    (sum, pos) => sum + pos.shares * pos.currentPrice,
    0
  );
  const totalValue = cash + portfolioValue;
  const totalGain = totalValue - INITIAL_CASH;
  const totalGainPercent = ((totalGain / INITIAL_CASH) * 100).toFixed(2);

  // Unikalne sektory
  const sectors = [...new Set(stocks.map((s) => s.sector))];

  // Filtrowanie i sortowanie
  const filteredStocks = stocks
    .filter((s) => filterSector === "all" || s.sector === filterSector)
    .sort((a, b) => {
      if (sortBy === "symbol") return a.symbol.localeCompare(b.symbol);
      if (sortBy === "change") return b.changePercent - a.changePercent;
      if (sortBy === "volume") return b.volume - a.volume;
      return 0;
    });

  const handleOrder = () => {
    if (!selectedStock || !shares || parseInt(shares) <= 0) return;

    const shareCount = parseInt(shares);
    const total = shareCount * selectedStock.price;

    if (orderType === "buy") {
      if (total > cash) {
        alert("Niewystarczające środki!");
        return;
      }

      setCash((prev) => prev - total);
      setPortfolio((prev) => {
        const existing = prev.find((p) => p.symbol === selectedStock.symbol);
        if (existing) {
          const newShares = existing.shares + shareCount;
          const newAvgPrice =
            (existing.avgPrice * existing.shares + total) / newShares;
          return prev.map((p) =>
            p.symbol === selectedStock.symbol
              ? { ...p, shares: newShares, avgPrice: newAvgPrice }
              : p
          );
        }
        return [
          ...prev,
          {
            symbol: selectedStock.symbol,
            name: selectedStock.name,
            shares: shareCount,
            avgPrice: selectedStock.price,
            currentPrice: selectedStock.price,
          },
        ];
      });

      setSuccessMessage(`Kupiono ${shareCount} akcji ${selectedStock.symbol} za ${total.toFixed(2)} PLN`);
    } else {
      const position = portfolio.find((p) => p.symbol === selectedStock.symbol);
      if (!position || position.shares < shareCount) {
        alert("Niewystarczająca liczba akcji!");
        return;
      }

      setCash((prev) => prev + total);
      setPortfolio((prev) =>
        prev
          .map((p) =>
            p.symbol === selectedStock.symbol
              ? { ...p, shares: p.shares - shareCount }
              : p
          )
          .filter((p) => p.shares > 0)
      );

      setSuccessMessage(`Sprzedano ${shareCount} akcji ${selectedStock.symbol} za ${total.toFixed(2)} PLN`);
    }

    // Dodaj transakcję
    setTransactions((prev) => [
      {
        id: Date.now().toString(),
        type: orderType,
        symbol: selectedStock.symbol,
        shares: shareCount,
        price: selectedStock.price,
        total,
        date: new Date().toLocaleString("pl-PL"),
      },
      ...prev,
    ]);

    addXP(10);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
    setShares("");
    setSelectedStock(null);
  };

  // Dane do wykresu kołowego portfolio
  const pieData = portfolio.map((pos) => ({
    name: pos.symbol,
    value: pos.shares * pos.currentPrice,
    color: sectorColors[stocks.find((s) => s.symbol === pos.symbol)?.sector || "Inne"] || "#6b7280",
  }));

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-3xl font-bold flex items-center gap-3">
              <Activity className="w-8 h-8 text-[var(--primary)]" />
              Symulator Giełdy GPW
            </h1>
            <p className="text-[var(--muted)] mt-1">
              {isLive ? "Dane rzeczywiste z GPW" : "Symulacja"} • Wirtualny kapitał: 100 000 PLN
            </p>
          </div>
          
          {/* Status giełdy */}
          <div className="flex items-center gap-4">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl ${
              marketStatus.isOpen 
                ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400"
            }`}>
              {marketStatus.isOpen ? (
                <Radio className="w-4 h-4 animate-pulse" />
              ) : (
                <Clock className="w-4 h-4" />
              )}
              <div className="text-sm">
                <div className="font-medium">{marketStatus.message}</div>
                <div className="text-xs opacity-75">{marketStatus.nextEvent}</div>
              </div>
            </div>
            
            <div className={`flex items-center gap-2 px-3 py-2 rounded-xl ${
              isLive 
                ? "bg-green-100 dark:bg-green-900/30"
                : "bg-amber-100 dark:bg-amber-900/30"
            }`}>
              {isLive ? (
                <Wifi className="w-4 h-4 text-green-500" />
              ) : (
                <WifiOff className="w-4 h-4 text-amber-500" />
              )}
              <span className="text-xs font-medium">
                {isLive ? "LIVE" : "SIM"}
              </span>
            </div>
            
            <button
              onClick={fetchStockData}
              disabled={isLoading}
              className="btn btn-outline flex items-center gap-2"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? "animate-spin" : ""}`} />
              Odśwież
            </button>
          </div>
        </div>
        
        {/* Ostatnia aktualizacja */}
        <div className="text-xs text-[var(--muted)] mt-2">
          Ostatnia aktualizacja: {lastRefresh.toLocaleTimeString("pl-PL")}
        </div>
      </div>

      {/* Indeksy GPW */}
      {indices.length > 0 && (
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3 mb-6">
          {indices.map((index) => (
            <div key={index.symbol} className="card py-3">
              <div className="text-xs text-[var(--muted)]">{index.symbol}</div>
              <div className="font-bold">{index.value.toLocaleString("pl-PL")}</div>
              <div className={`text-sm flex items-center gap-1 ${
                index.changePercent >= 0 ? "text-green-500" : "text-red-500"
              }`}>
                {index.changePercent >= 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {index.changePercent >= 0 ? "+" : ""}{index.changePercent.toFixed(2)}%
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <Wallet className="w-6 h-6 text-green-500" />
            </div>
            <div>
              <p className="text-sm text-[var(--muted)]">Gotówka</p>
              <p className="text-xl font-bold">{cash.toLocaleString("pl-PL")} PLN</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <PieChart className="w-6 h-6 text-blue-500" />
            </div>
            <div>
              <p className="text-sm text-[var(--muted)]">Portfel</p>
              <p className="text-xl font-bold">{portfolioValue.toLocaleString("pl-PL", { maximumFractionDigits: 2 })} PLN</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <p className="text-sm text-[var(--muted)]">Łączna wartość</p>
              <p className="text-xl font-bold">{totalValue.toLocaleString("pl-PL", { maximumFractionDigits: 2 })} PLN</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
              totalGain >= 0 
                ? "bg-green-100 dark:bg-green-900/30" 
                : "bg-red-100 dark:bg-red-900/30"
            }`}>
              {totalGain >= 0 ? (
                <TrendingUp className="w-6 h-6 text-green-500" />
              ) : (
                <TrendingDown className="w-6 h-6 text-red-500" />
              )}
            </div>
            <div>
              <p className="text-sm text-[var(--muted)]">Zysk/Strata</p>
              <p className={`text-xl font-bold ${totalGain >= 0 ? "text-green-500" : "text-red-500"}`}>
                {totalGain >= 0 ? "+" : ""}{totalGain.toLocaleString("pl-PL", { maximumFractionDigits: 2 })} PLN ({totalGainPercent}%)
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 mb-6 flex-wrap">
        {[
          { id: "market", label: "Rynek", icon: BarChart3 },
          { id: "indices", label: "Indeksy", icon: Activity },
          { id: "portfolio", label: "Mój Portfel", icon: PieChart },
          { id: "history", label: "Historia", icon: Clock },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as typeof activeTab)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
              activeTab === tab.id
                ? "bg-[var(--primary)] text-white"
                : "bg-[var(--card)] hover:bg-[var(--card-hover)]"
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {activeTab === "indices" && (
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-xl font-bold mb-4">Indeksy GPW</h2>
                <div className="space-y-4">
                  {indices.map((index) => (
                    <div key={index.symbol} className="flex items-center justify-between p-4 rounded-xl bg-[var(--card-hover)]">
                      <div>
                        <div className="font-bold text-lg">{index.symbol}</div>
                        <div className="text-sm text-[var(--muted)]">{index.name}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-xl font-bold">{index.value.toLocaleString("pl-PL", { minimumFractionDigits: 2 })}</div>
                        <div className={`flex items-center justify-end gap-1 ${
                          index.changePercent >= 0 ? "text-green-500" : "text-red-500"
                        }`}>
                          {index.changePercent >= 0 ? (
                            <TrendingUp className="w-4 h-4" />
                          ) : (
                            <TrendingDown className="w-4 h-4" />
                          )}
                          {index.changePercent >= 0 ? "+" : ""}{index.change.toFixed(2)} ({index.changePercent.toFixed(2)}%)
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Wykres historyczny wybranej spółki */}
              {selectedStockHistory.length > 0 && selectedStock && (
                <div className="card">
                  <h2 className="text-xl font-bold mb-4">Historia: {selectedStock.symbol}</h2>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={selectedStockHistory}>
                        <XAxis dataKey="date" fontSize={10} />
                        <YAxis fontSize={12} domain={["auto", "auto"]} />
                        <Tooltip />
                        <Area 
                          type="monotone" 
                          dataKey="close" 
                          stroke="#3b82f6" 
                          fill="#3b82f680"
                          strokeWidth={2}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === "market" && (
            <>
              {/* Loading state */}
              {isLoading ? (
                <div className="card text-center py-12">
                  <RefreshCw className="w-12 h-12 mx-auto text-[var(--primary)] animate-spin mb-4" />
                  <p className="text-[var(--muted)]">Pobieranie danych z GPW...</p>
                </div>
              ) : (
              <>
              {/* Filters */}
              <div className="card flex flex-wrap gap-4 items-center">
                <div>
                  <label className="text-sm text-[var(--muted)] block mb-1">Sektor</label>
                  <select
                    title="Filtruj po sektorze"
                    value={filterSector}
                    onChange={(e) => setFilterSector(e.target.value)}
                    className="input"
                  >
                    <option value="all">Wszystkie</option>
                    {sectors.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-sm text-[var(--muted)] block mb-1">Sortuj</label>
                  <select
                    title="Sortuj według"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                    className="input"
                  >
                    <option value="symbol">Symbol</option>
                    <option value="change">Zmiana %</option>
                    <option value="volume">Wolumen</option>
                  </select>
                </div>
                <div className="flex items-center gap-2 ml-auto text-sm text-[var(--muted)]">
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Ceny aktualizują się automatycznie
                </div>
              </div>

              {/* Stock List */}
              <div className="card overflow-hidden">
                <h2 className="text-xl font-bold mb-4">Notowania GPW</h2>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="text-left text-sm text-[var(--muted)] border-b border-[var(--border)]">
                        <th className="pb-3 font-medium">Symbol</th>
                        <th className="pb-3 font-medium">Nazwa</th>
                        <th className="pb-3 font-medium text-right">Cena</th>
                        <th className="pb-3 font-medium text-right">Zmiana</th>
                        <th className="pb-3 font-medium text-right">Wolumen</th>
                        <th className="pb-3 font-medium">Akcja</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredStocks.map((stock) => (
                        <motion.tr
                          key={stock.symbol}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="border-b border-[var(--border)] hover:bg-[var(--card-hover)] transition-colors"
                        >
                          <td className="py-3">
                            <span className="font-bold">{stock.symbol}</span>
                            <span
                              className="ml-2 text-xs px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: `${sectorColors[stock.sector]}20`, color: sectorColors[stock.sector] }}
                            >
                              {stock.sector}
                            </span>
                          </td>
                          <td className="py-3 text-sm text-[var(--muted)]">{stock.name}</td>
                          <td className="py-3 text-right font-mono font-medium">
                            {stock.price.toLocaleString("pl-PL", { minimumFractionDigits: 2 })} PLN
                          </td>
                          <td className="py-3 text-right">
                            <span
                              className={`inline-flex items-center gap-1 font-medium ${
                                stock.changePercent >= 0 ? "text-green-500" : "text-red-500"
                              }`}
                            >
                              {stock.changePercent >= 0 ? (
                                <ArrowUpRight className="w-4 h-4" />
                              ) : (
                                <ArrowDownRight className="w-4 h-4" />
                              )}
                              {stock.changePercent >= 0 ? "+" : ""}
                              {stock.changePercent}%
                            </span>
                          </td>
                          <td className="py-3 text-right text-sm text-[var(--muted)]">
                            {(stock.volume / 1000000).toFixed(2)}M
                          </td>
                          <td className="py-3">
                            <button
                              onClick={() => {
                                setSelectedStock(stock);
                                setOrderType("buy");
                              }}
                              className="btn btn-primary btn-sm"
                            >
                              Handluj
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Price Chart */}
              {priceHistory.length > 1 && (
                <div className="card">
                  <h2 className="text-xl font-bold mb-4">Wykres cen (ostatnie 20 ticków)</h2>
                  <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={priceHistory}>
                        <XAxis dataKey="time" fontSize={12} />
                        <YAxis fontSize={12} domain={["auto", "auto"]} />
                        <Tooltip />
                        <Line type="monotone" dataKey="PKO" stroke="#3b82f6" dot={false} strokeWidth={2} />
                        <Line type="monotone" dataKey="CDR" stroke="#ef4444" dot={false} strokeWidth={2} />
                        <Line type="monotone" dataKey="PKN" stroke="#f59e0b" dot={false} strokeWidth={2} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="flex gap-4 mt-4 justify-center text-sm">
                    <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500"></span> PKO BP</span>
                    <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500"></span> CD Projekt</span>
                    <span className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-amber-500"></span> PKN Orlen</span>
                  </div>
                </div>
              )}
              </>
              )}
            </>
          )}

          {activeTab === "portfolio" && (
            <>
              {portfolio.length === 0 ? (
                <div className="card text-center py-12">
                  <PieChart className="w-16 h-16 mx-auto text-[var(--muted)] mb-4" />
                  <h3 className="text-xl font-bold mb-2">Twój portfel jest pusty</h3>
                  <p className="text-[var(--muted)]">Kup akcje w zakładce &quot;Rynek&quot;, aby zbudować swój portfel</p>
                </div>
              ) : (
                <>
                  {/* Portfolio Table */}
                  <div className="card overflow-hidden">
                    <h2 className="text-xl font-bold mb-4">Moje pozycje</h2>
                    <table className="w-full">
                      <thead>
                        <tr className="text-left text-sm text-[var(--muted)] border-b border-[var(--border)]">
                          <th className="pb-3 font-medium">Symbol</th>
                          <th className="pb-3 font-medium text-right">Ilość</th>
                          <th className="pb-3 font-medium text-right">Śr. cena zakupu</th>
                          <th className="pb-3 font-medium text-right">Obecna cena</th>
                          <th className="pb-3 font-medium text-right">Wartość</th>
                          <th className="pb-3 font-medium text-right">Zysk/Strata</th>
                        </tr>
                      </thead>
                      <tbody>
                        {portfolio.map((pos) => {
                          const gain = (pos.currentPrice - pos.avgPrice) * pos.shares;
                          const gainPercent = ((pos.currentPrice - pos.avgPrice) / pos.avgPrice) * 100;
                          return (
                            <tr key={pos.symbol} className="border-b border-[var(--border)]">
                              <td className="py-3 font-bold">{pos.symbol}</td>
                              <td className="py-3 text-right">{pos.shares}</td>
                              <td className="py-3 text-right font-mono">{pos.avgPrice.toFixed(2)} PLN</td>
                              <td className="py-3 text-right font-mono">{pos.currentPrice.toFixed(2)} PLN</td>
                              <td className="py-3 text-right font-mono font-medium">
                                {(pos.shares * pos.currentPrice).toLocaleString("pl-PL", { maximumFractionDigits: 2 })} PLN
                              </td>
                              <td className={`py-3 text-right font-medium ${gain >= 0 ? "text-green-500" : "text-red-500"}`}>
                                {gain >= 0 ? "+" : ""}{gain.toFixed(2)} PLN ({gainPercent >= 0 ? "+" : ""}{gainPercent.toFixed(2)}%)
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>

                  {/* Pie Chart */}
                  {pieData.length > 0 && (
                    <div className="card">
                      <h2 className="text-xl font-bold mb-4">Struktura portfela</h2>
                      <div className="h-64">
                        <ResponsiveContainer width="100%" height="100%">
                          <RechartsPie>
                            <Pie
                              data={pieData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                              label={({ name, percent }) => `${name} ${((percent ?? 0) * 100).toFixed(0)}%`}
                            >
                              {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip formatter={(value: number) => `${value.toLocaleString("pl-PL")} PLN`} />
                          </RechartsPie>
                        </ResponsiveContainer>
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {activeTab === "history" && (
            <div className="card">
              <h2 className="text-xl font-bold mb-4">Historia transakcji</h2>
              {transactions.length === 0 ? (
                <p className="text-center text-[var(--muted)] py-8">Brak transakcji</p>
              ) : (
                <div className="space-y-3">
                  {transactions.map((tx) => (
                    <div
                      key={tx.id}
                      className={`flex items-center gap-4 p-4 rounded-xl ${
                        tx.type === "buy"
                          ? "bg-green-50 dark:bg-green-900/20"
                          : "bg-red-50 dark:bg-red-900/20"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          tx.type === "buy" ? "bg-green-500" : "bg-red-500"
                        }`}
                      >
                        {tx.type === "buy" ? (
                          <ArrowUpRight className="w-5 h-5 text-white" />
                        ) : (
                          <ArrowDownRight className="w-5 h-5 text-white" />
                        )}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium">
                          {tx.type === "buy" ? "Kupno" : "Sprzedaż"} {tx.shares}x {tx.symbol}
                        </p>
                        <p className="text-sm text-[var(--muted)]">{tx.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">{tx.total.toLocaleString("pl-PL")} PLN</p>
                        <p className="text-sm text-[var(--muted)]">@ {tx.price.toFixed(2)} PLN</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Order Panel */}
        <div className="space-y-6">
          {/* Order Form */}
          <div className="card sticky top-4">
            <h2 className="text-xl font-bold mb-4">Zlecenie</h2>

            {selectedStock ? (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-[var(--card-hover)]">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-lg">{selectedStock.symbol}</span>
                    <span
                      className={`flex items-center gap-1 text-sm font-medium ${
                        selectedStock.changePercent >= 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {selectedStock.changePercent >= 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                      {selectedStock.changePercent >= 0 ? "+" : ""}
                      {selectedStock.changePercent}%
                    </span>
                  </div>
                  <p className="text-2xl font-bold">{selectedStock.price.toFixed(2)} PLN</p>
                  <p className="text-sm text-[var(--muted)]">{selectedStock.name}</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setOrderType("buy")}
                    className={`flex-1 py-2 rounded-xl font-medium transition-all ${
                      orderType === "buy"
                        ? "bg-green-500 text-white"
                        : "bg-[var(--card-hover)]"
                    }`}
                  >
                    Kup
                  </button>
                  <button
                    onClick={() => setOrderType("sell")}
                    className={`flex-1 py-2 rounded-xl font-medium transition-all ${
                      orderType === "sell"
                        ? "bg-red-500 text-white"
                        : "bg-[var(--card-hover)]"
                    }`}
                  >
                    Sprzedaj
                  </button>
                </div>

                <div>
                  <label className="text-sm text-[var(--muted)] block mb-2">Ilość akcji</label>
                  <input
                    type="number"
                    value={shares}
                    onChange={(e) => setShares(e.target.value)}
                    className="input w-full"
                    min="1"
                    placeholder="Wpisz ilość"
                  />
                </div>

                {shares && parseInt(shares) > 0 && (
                  <div className="p-4 rounded-xl bg-[var(--card-hover)]">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-[var(--muted)]">Wartość transakcji</span>
                      <span className="font-bold">
                        {(parseInt(shares) * selectedStock.price).toLocaleString("pl-PL")} PLN
                      </span>
                    </div>
                    {orderType === "buy" && (
                      <div className="flex justify-between text-sm">
                        <span className="text-[var(--muted)]">Dostępne środki</span>
                        <span className={parseInt(shares) * selectedStock.price > cash ? "text-red-500" : "text-green-500"}>
                          {cash.toLocaleString("pl-PL")} PLN
                        </span>
                      </div>
                    )}
                    {orderType === "sell" && (
                      <div className="flex justify-between text-sm">
                        <span className="text-[var(--muted)]">Posiadane akcje</span>
                        <span>
                          {portfolio.find((p) => p.symbol === selectedStock.symbol)?.shares || 0}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                <button
                  onClick={handleOrder}
                  disabled={!shares || parseInt(shares) <= 0}
                  className={`btn w-full ${
                    orderType === "buy" ? "bg-green-500 hover:bg-green-600" : "bg-red-500 hover:bg-red-600"
                  } text-white disabled:opacity-50`}
                >
                  {orderType === "buy" ? "Kup akcje" : "Sprzedaj akcje"}
                </button>

                <button
                  onClick={() => setSelectedStock(null)}
                  className="btn btn-outline w-full"
                >
                  Anuluj
                </button>
              </div>
            ) : (
              <div className="text-center py-8">
                <Target className="w-12 h-12 mx-auto text-[var(--muted)] mb-4" />
                <p className="text-[var(--muted)]">
                  Wybierz spółkę z listy, aby złożyć zlecenie
                </p>
              </div>
            )}
          </div>

          {/* Tips */}
          <div className="card bg-gradient-to-br from-amber-50 to-yellow-50 dark:from-amber-900/20 dark:to-yellow-900/20 border-amber-200 dark:border-amber-800">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-amber-700 dark:text-amber-300 mb-1">Wskazówka inwestycyjna</p>
                <p className="text-amber-600 dark:text-amber-400">
                  Dywersyfikuj portfel! Nie wkładaj wszystkich środków w jedną spółkę. 
                  Rozłóż ryzyko na różne sektory gospodarki.
                </p>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="card">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-500" />
              Szybkie statystyki
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Liczba pozycji</span>
                <span className="font-medium">{portfolio.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">Transakcji dziś</span>
                <span className="font-medium">{transactions.length}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--muted)]">% w gotówce</span>
                <span className="font-medium">{((cash / totalValue) * 100).toFixed(1)}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Animation */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 flex items-center justify-center z-50 bg-black/50"
          >
            <div className="bg-white dark:bg-[var(--card)] rounded-3xl p-8 text-center">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-bold mb-2">Transakcja wykonana!</h2>
              <p className="text-[var(--muted)]">{successMessage}</p>
              <p className="text-sm text-green-500 mt-2">+10 XP</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
