"use client";

import { useState, useEffect } from "react";
import { useStore } from "@/lib/store";
import { motion, AnimatePresence } from "framer-motion";
import {
  Github,
  Star,
  GitFork,
  ExternalLink,
  BookOpen,
  TrendingUp,
  Building2,
  LineChart,
  Wallet,
  Receipt,
  Search,
  Bookmark,
  BookmarkCheck,
  Clock,
  Code,
  Wrench,
  GraduationCap,
  FileCode,
  RefreshCw,
  CheckCircle,
  Eye,
} from "lucide-react";
import { getLearningResources, RESOURCE_CATEGORIES, LearningResource } from "@/lib/api";

type CategoryKey = keyof typeof RESOURCE_CATEGORIES;

const categoryIcons: Record<CategoryKey, React.ReactNode> = {
  accounting: <BookOpen className="w-5 h-5" />,
  finance: <TrendingUp className="w-5 h-5" />,
  banking: <Building2 className="w-5 h-5" />,
  trading: <LineChart className="w-5 h-5" />,
  budgeting: <Wallet className="w-5 h-5" />,
  taxes: <Receipt className="w-5 h-5" />,
};

const typeIcons: Record<LearningResource['category'], React.ReactNode> = {
  tutorial: <GraduationCap className="w-4 h-4" />,
  library: <Code className="w-4 h-4" />,
  tool: <Wrench className="w-4 h-4" />,
  course: <BookOpen className="w-4 h-4" />,
  example: <FileCode className="w-4 h-4" />,
};

const typeLabels: Record<LearningResource['category'], string> = {
  tutorial: 'Poradnik',
  library: 'Biblioteka',
  tool: 'Narzędzie',
  course: 'Kurs',
  example: 'Przykład',
};

const difficultyColors: Record<LearningResource['difficulty'], string> = {
  beginner: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  intermediate: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  advanced: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
};

const difficultyLabels: Record<LearningResource['difficulty'], string> = {
  beginner: 'Początkujący',
  intermediate: 'Średniozaawansowany',
  advanced: 'Zaawansowany',
};

// Przechowuj polubione i przejrzane zasoby w localStorage
function useResourceProgress() {
  const [bookmarked, setBookmarked] = useState<Set<string>>(new Set());
  const [viewed, setViewed] = useState<Set<string>>(new Set());
  
  useEffect(() => {
    const savedBookmarks = localStorage.getItem('finlearn-bookmarked-resources');
    const savedViewed = localStorage.getItem('finlearn-viewed-resources');
    // Użyj setTimeout, aby uniknąć synchronicznego setState w efekcie
    setTimeout(() => {
      if (savedBookmarks) setBookmarked(new Set(JSON.parse(savedBookmarks)));
      if (savedViewed) setViewed(new Set(JSON.parse(savedViewed)));
    }, 0);
  }, []);
  
  const toggleBookmark = (id: string) => {
    setBookmarked(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      localStorage.setItem('finlearn-bookmarked-resources', JSON.stringify([...newSet]));
      return newSet;
    });
  };
  
  const markAsViewed = (id: string) => {
    if (!viewed.has(id)) {
      setViewed(prev => {
        const newSet = new Set(prev);
        newSet.add(id);
        localStorage.setItem('finlearn-viewed-resources', JSON.stringify([...newSet]));
        return newSet;
      });
      return true; // Zwróć true jeśli to pierwsza wizyta
    }
    return false;
  };
  
  return { bookmarked, viewed, toggleBookmark, markAsViewed };
}

export default function ZasobyPage() {
  const { addXP } = useStore();
  const [activeCategory, setActiveCategory] = useState<CategoryKey>('finance');
  const [resources, setResources] = useState<LearningResource[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState<LearningResource['category'] | 'all'>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<LearningResource['difficulty'] | 'all'>('all');
  const [showBookmarkedOnly, setShowBookmarkedOnly] = useState(false);
  
  const { bookmarked, viewed, toggleBookmark, markAsViewed } = useResourceProgress();

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      try {
        const data = await getLearningResources(activeCategory, 15);
        setResources(data);
      } catch (error) {
        console.error('Error fetching resources:', error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchResources();
  }, [activeCategory]);

  const handleResourceClick = (resource: LearningResource) => {
    const isFirstView = markAsViewed(resource.id);
    if (isFirstView) {
      addXP(5); // +5 XP za pierwsze odwiedzenie zasobu
    }
    window.open(resource.url, '_blank', 'noopener,noreferrer');
  };

  // Filtrowanie zasobów
  const filteredResources = resources.filter(r => {
    if (showBookmarkedOnly && !bookmarked.has(r.id)) return false;
    if (searchQuery && !r.name.toLowerCase().includes(searchQuery.toLowerCase()) && 
        !r.description.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (filterType !== 'all' && r.category !== filterType) return false;
    if (filterDifficulty !== 'all' && r.difficulty !== filterDifficulty) return false;
    return true;
  });

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === 0) return 'Dzisiaj';
    if (diffDays === 1) return 'Wczoraj';
    if (diffDays < 7) return `${diffDays} dni temu`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} tyg. temu`;
    return date.toLocaleDateString('pl-PL');
  };

  return (
    <div className="max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center">
            <Github className="w-6 h-6 text-white" />
          </div>
          Zasoby edukacyjne
        </h1>
        <p className="text-[var(--muted)] mt-2">
          Odkrywaj najlepsze narzędzia i materiały do nauki z GitHub. Zdobywaj XP za eksplorację!
        </p>
      </div>

      {/* Kategorie */}
      <div className="flex flex-wrap gap-2 mb-6">
        {(Object.keys(RESOURCE_CATEGORIES) as CategoryKey[]).map((key) => (
          <button
            key={key}
            onClick={() => setActiveCategory(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all ${
              activeCategory === key
                ? 'bg-[var(--primary)] text-white shadow-lg'
                : 'bg-[var(--card)] hover:bg-[var(--card-hover)] border border-[var(--border)]'
            }`}
          >
            {categoryIcons[key]}
            {RESOURCE_CATEGORIES[key].name}
          </button>
        ))}
      </div>

      {/* Filtry i wyszukiwanie */}
      <div className="card mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* Wyszukiwarka */}
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[var(--muted)]" />
            <input
              type="text"
              placeholder="Szukaj zasobów..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Szukaj zasobów"
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
            />
          </div>
          
          {/* Filtr typu */}
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value as LearningResource['category'] | 'all')}
            aria-label="Filtruj według typu"
            className="px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
          >
            <option value="all">Wszystkie typy</option>
            <option value="tutorial">Poradniki</option>
            <option value="library">Biblioteki</option>
            <option value="tool">Narzędzia</option>
            <option value="course">Kursy</option>
            <option value="example">Przykłady</option>
          </select>
          
          {/* Filtr trudności */}
          <select
            value={filterDifficulty}
            onChange={(e) => setFilterDifficulty(e.target.value as LearningResource['difficulty'] | 'all')}
            aria-label="Filtruj według poziomu trudności"
            className="px-4 py-3 rounded-xl bg-[var(--background)] border border-[var(--border)] focus:outline-none focus:border-[var(--primary)]"
          >
            <option value="all">Wszystkie poziomy</option>
            <option value="beginner">Początkujący</option>
            <option value="intermediate">Średniozaawansowany</option>
            <option value="advanced">Zaawansowany</option>
          </select>
          
          {/* Przycisk ulubionych */}
          <button
            onClick={() => setShowBookmarkedOnly(!showBookmarkedOnly)}
            className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all ${
              showBookmarkedOnly
                ? 'bg-[var(--primary)] text-white'
                : 'bg-[var(--background)] border border-[var(--border)] hover:bg-[var(--card-hover)]'
            }`}
            title={showBookmarkedOnly ? 'Pokaż wszystkie' : 'Pokaż tylko zapisane'}
          >
            <Bookmark className="w-5 h-5" />
            <span className="hidden md:inline">Zapisane</span>
            {bookmarked.size > 0 && (
              <span className={`text-xs px-2 py-0.5 rounded-full ${
                showBookmarkedOnly ? 'bg-white/20' : 'bg-[var(--primary)] text-white'
              }`}>
                {bookmarked.size}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Statystyki */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-[var(--primary)]">{resources.length}</p>
          <p className="text-sm text-[var(--muted)]">Znalezionych zasobów</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-green-500">{viewed.size}</p>
          <p className="text-sm text-[var(--muted)]">Przejrzanych</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-yellow-500">{bookmarked.size}</p>
          <p className="text-sm text-[var(--muted)]">Zapisanych</p>
        </div>
        <div className="card p-4 text-center">
          <p className="text-2xl font-bold text-purple-500">{viewed.size * 5}</p>
          <p className="text-sm text-[var(--muted)]">XP zdobyte</p>
        </div>
      </div>

      {/* Lista zasobów */}
      <div className="space-y-4">
        {loading ? (
          <div className="card p-12 text-center">
            <RefreshCw className="w-8 h-8 mx-auto mb-4 animate-spin text-[var(--primary)]" />
            <p className="text-[var(--muted)]">Ładowanie zasobów...</p>
          </div>
        ) : filteredResources.length === 0 ? (
          <div className="card p-12 text-center">
            <Search className="w-12 h-12 mx-auto mb-4 text-[var(--muted)]" />
            <p className="text-lg font-medium mb-2">Nie znaleziono zasobów</p>
            <p className="text-[var(--muted)]">Spróbuj zmienić filtry lub kategorię</p>
          </div>
        ) : (
          <AnimatePresence mode="popLayout">
            {filteredResources.map((resource, index) => (
              <motion.div
                key={resource.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ delay: index * 0.05 }}
                className={`card p-5 hover:shadow-lg transition-all cursor-pointer group ${
                  viewed.has(resource.id) ? 'border-l-4 border-l-green-500' : ''
                }`}
                onClick={() => handleResourceClick(resource)}
              >
                <div className="flex items-start gap-4">
                  {/* Ikona typu */}
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 flex items-center justify-center flex-shrink-0">
                    {typeIcons[resource.category]}
                  </div>
                  
                  {/* Treść */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-bold text-lg group-hover:text-[var(--primary)] transition-colors flex items-center gap-2">
                          {resource.name}
                          {viewed.has(resource.id) && (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          )}
                        </h3>
                        <p className="text-sm text-[var(--muted)] mb-2">
                          by <a 
                            href={resource.ownerUrl} 
                            target="_blank" 
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="hover:text-[var(--primary)] underline"
                          >
                            {resource.owner}
                          </a>
                        </p>
                      </div>
                      
                      {/* Przyciski akcji */}
                      <div className="flex items-center gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            toggleBookmark(resource.id);
                          }}
                          className={`p-2 rounded-lg transition-colors ${
                            bookmarked.has(resource.id)
                              ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30'
                              : 'hover:bg-[var(--card-hover)]'
                          }`}
                          title={bookmarked.has(resource.id) ? 'Usuń z zapisanych' : 'Zapisz'}
                        >
                          {bookmarked.has(resource.id) ? (
                            <BookmarkCheck className="w-5 h-5" />
                          ) : (
                            <Bookmark className="w-5 h-5" />
                          )}
                        </button>
                        <ExternalLink className="w-5 h-5 text-[var(--muted)] group-hover:text-[var(--primary)]" />
                      </div>
                    </div>
                    
                    <p className="text-sm text-[var(--foreground)] mb-3 line-clamp-2">
                      {resource.description}
                    </p>
                    
                    {/* Tagi */}
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[resource.difficulty]}`}>
                        {difficultyLabels[resource.difficulty]}
                      </span>
                      <span className="px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400 flex items-center gap-1">
                        {typeIcons[resource.category]}
                        {typeLabels[resource.category]}
                      </span>
                      {resource.language && resource.language !== 'Unknown' && (
                        <span className="px-2 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                          {resource.language}
                        </span>
                      )}
                      {resource.topics.slice(0, 3).map(topic => (
                        <span key={topic} className="px-2 py-1 rounded-full text-xs bg-[var(--card-hover)] text-[var(--muted)]">
                          {topic}
                        </span>
                      ))}
                    </div>
                    
                    {/* Statystyki */}
                    <div className="flex items-center gap-4 text-sm text-[var(--muted)]">
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        {resource.stars.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <GitFork className="w-4 h-4" />
                        {resource.forks.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {formatDate(resource.lastUpdated)}
                      </span>
                      {!viewed.has(resource.id) && (
                        <span className="flex items-center gap-1 text-[var(--primary)]">
                          <Eye className="w-4 h-4" />
                          +5 XP
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        )}
      </div>

      {/* Informacja o XP */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mt-8 p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-200 dark:border-purple-800"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-500 flex items-center justify-center">
            <Star className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="font-medium">Zdobywaj XP za eksplorację!</p>
            <p className="text-sm text-[var(--muted)]">
              Każde nowe repozytorium które odwiedzisz daje +5 XP. Przeglądaj, ucz się i rozwijaj!
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
