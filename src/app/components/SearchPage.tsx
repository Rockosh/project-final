import { useState } from 'react';
import { Search, MapPin, ThermometerSun, Cloud, Droplet, Leaf, BookOpen, MessageSquare } from 'lucide-react';

export function SearchPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClimate, setSelectedClimate] = useState('');
  const [results, setResults] = useState<typeof allResults>([]);
  const [searched, setSearched] = useState(false);

  const climateZones = [
    { id: 'temperate', name: 'Умеренный', temp: '+5°C до +20°C', icon: Cloud },
    { id: 'warm', name: 'Теплый', temp: '+20°C до +30°C', icon: ThermometerSun },
    { id: 'cold', name: 'Холодный', temp: '-10°C до +5°C', icon: ThermometerSun },
    { id: 'humid', name: 'Влажный', temp: 'Высокая влажность', icon: Droplet },
  ];

  const allResults = [
    {
      id: 1,
      type: 'plant',
      title: 'Томаты для умеренного климата',
      description: 'Лучшие сорта томатов, адаптированные к умеренному климату средней полосы',
      climate: 'temperate',
      relevance: 95,
    },
    {
      id: 2,
      type: 'advice',
      title: 'Подготовка почвы к сезону в умеренном климате',
      description: 'Пошаговая инструкция по подготовке грунта весной',
      climate: 'temperate',
      relevance: 88,
    },
    {
      id: 3,
      type: 'forum',
      title: 'Форум: Садоводство в умеренной зоне',
      description: 'Обсуждение особенностей выращивания растений в умеренном климате',
      climate: 'temperate',
      relevance: 82,
    },
    {
      id: 4,
      type: 'plant',
      title: 'Перец и баклажаны для теплого климата',
      description: 'Сорта, идеально подходящие для жаркого лета',
      climate: 'warm',
      relevance: 91,
    },
    {
      id: 5,
      type: 'advice',
      title: 'Полив в условиях жары',
      description: 'Как правильно поливать растения при высоких температурах',
      climate: 'warm',
      relevance: 85,
    },
    {
      id: 6,
      type: 'plant',
      title: 'Морозостойкие культуры',
      description: 'Растения, которые выживают при сильных морозах',
      climate: 'cold',
      relevance: 90,
    },
    {
      id: 7,
      type: 'plant',
      title: 'Растения для влажного климата',
      description: 'Культуры, любящие высокую влажность и частые дожди',
      climate: 'humid',
      relevance: 87,
    },
  ];

  const handleSearch = () => {
    let filtered = allResults;

    if (selectedClimate) {
      filtered = filtered.filter((r) => r.climate === selectedClimate);
    }

    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (r) =>
          r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          r.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    setResults(filtered);
    setSearched(true);
  };

  const handleResultClick = (title: string) => {
    alert(`Открываем: ${title}`);
  };

  const climateLabel: Record<string, string> = {
    temperate: 'Умеренный',
    warm: 'Теплый',
    cold: 'Холодный',
    humid: 'Влажный',
  };

  const typeIcon: Record<string, JSX.Element> = {
    plant: <Leaf size={14} />,
    advice: <BookOpen size={14} />,
    forum: <MessageSquare size={14} />,
  };

  const typeLabel: Record<string, string> = {
    plant: 'Растение',
    advice: 'Совет',
    forum: 'Форум',
  };

  const typeColor: Record<string, string> = {
    plant: 'bg-green-100 text-green-700',
    advice: 'bg-blue-100 text-blue-700',
    forum: 'bg-purple-100 text-purple-700',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Поиск по климатическим зонам</h1>
        <p className="text-gray-600">Найдите растения и советы, подходящие для вашего региона</p>
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8">
        <div className="mb-6">
          <label className="block text-sm mb-2 text-gray-700">Поиск растений и советов</label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              placeholder="Введите название растения или ключевое слово..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm mb-3 text-gray-700">Выберите климатическую зону</label>
          <div className="grid grid-cols-4 gap-3">
            {climateZones.map((zone) => (
              <button
                key={zone.id}
                type="button"
                onClick={() => setSelectedClimate(zone.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedClimate === zone.id
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-200 bg-white hover:border-green-300'
                }`}
              >
                <zone.icon
                  className={`mb-2 ${selectedClimate === zone.id ? 'text-green-600' : 'text-gray-500'}`}
                  size={24}
                />
                <div className="text-sm mb-1">{zone.name}</div>
                <div className="text-xs text-gray-500">{zone.temp}</div>
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleSearch}
          className="mt-6 w-full py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          Найти подходящие растения
        </button>
      </div>

      {searched && (
        <div className="bg-white rounded-lg border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-xl">Результаты поиска</h2>
            <p className="text-sm text-gray-600 mt-1">
              {results.length > 0 ? `Найдено ${results.length} результатов` : 'Ничего не найдено'}
            </p>
          </div>
          <div className="divide-y divide-gray-200">
            {results.map((result) => (
              <div
                key={result.id}
                onClick={() => handleResultClick(result.title)}
                className="p-5 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className={`flex items-center gap-1 px-2 py-1 rounded text-xs ${typeColor[result.type]}`}>
                        {typeIcon[result.type]}
                        {typeLabel[result.type]}
                      </span>
                      <span className="flex items-center gap-1 text-xs text-gray-500">
                        <MapPin size={12} />
                        {climateLabel[result.climate]}
                      </span>
                    </div>
                    <h3 className="text-lg mb-1 text-gray-900 hover:text-green-600">{result.title}</h3>
                    <p className="text-sm text-gray-600">{result.description}</p>
                  </div>
                  <div className="ml-4 text-sm text-gray-500">
                    Релевантность: {result.relevance}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}