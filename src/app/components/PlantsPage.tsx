import { useState } from 'react';
import { Leaf, Droplet, Sun, ThermometerSun, Calendar, X, Search, BookmarkPlus, Bookmark } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function PlantsPage() {
  const [plants, setPlants] = useState([
    {
      id: 1,
      name: 'Томат Черри',
      latinName: 'Solanum lycopersicum',
      difficulty: 'Средняя',
      climate: 'Умеренный, теплый',
      watering: 'Регулярный',
      sunlight: 'Полное солнце',
      season: 'Март - Октябрь',
      saved: false,
      image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=300&h=200&fit=crop'
    },
    {
      id: 2,
      name: 'Роза чайная',
      latinName: 'Rosa',
      difficulty: 'Высокая',
      climate: 'Умеренный',
      watering: 'Умеренный',
      sunlight: 'Полное солнце',
      season: 'Апрель - Сентябрь',
      saved: false,
      image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=300&h=200&fit=crop'
    },
    {
      id: 3,
      name: 'Огурец тепличный',
      latinName: 'Cucumis sativus',
      difficulty: 'Низкая',
      climate: 'Теплый, влажный',
      watering: 'Обильный',
      sunlight: 'Полутень',
      season: 'Апрель - Сентябрь',
      saved: false,
      image: 'https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=300&h=200&fit=crop'
    },
    {
      id: 4,
      name: 'Лаванда',
      latinName: 'Lavandula',
      difficulty: 'Низкая',
      climate: 'Сухой, теплый',
      watering: 'Редкий',
      sunlight: 'Полное солнце',
      season: 'Май - Август',
      saved: false,
      image: 'https://images.unsplash.com/photo-1499002238440-d264edd596ec?w=300&h=200&fit=crop'
    },
    {
      id: 5,
      name: 'Перец болгарский',
      latinName: 'Capsicum annuum',
      difficulty: 'Средняя',
      climate: 'Теплый',
      watering: 'Регулярный',
      sunlight: 'Полное солнце',
      season: 'Март - Октябрь',
      saved: false,
      image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?w=300&h=200&fit=crop'
    },
    {
      id: 6,
      name: 'Базилик',
      latinName: 'Ocimum basilicum',
      difficulty: 'Низкая',
      climate: 'Теплый',
      watering: 'Умеренный',
      sunlight: 'Полное солнце',
      season: 'Май - Сентябрь',
      saved: false,
      image: 'https://images.unsplash.com/photo-1618375569909-3c8616cf7733?w=300&h=200&fit=crop'
    },
  ]);

  const [selectedPlant, setSelectedPlant] = useState<typeof plants[0] | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterDifficulty, setFilterDifficulty] = useState('');
  const [showSaved, setShowSaved] = useState(false);

  const handleSave = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setPlants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, saved: !p.saved } : p))
    );
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Низкая': return 'bg-green-100 text-green-700';
      case 'Средняя': return 'bg-yellow-100 text-yellow-700';
      case 'Высокая': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const filtered = plants.filter((p) => {
    const matchSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.latinName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchDifficulty = filterDifficulty ? p.difficulty === filterDifficulty : true;
    const matchSaved = showSaved ? p.saved : true;
    return matchSearch && matchDifficulty && matchSaved;
  });

  const savedCount = plants.filter((p) => p.saved).length;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">База знаний о растениях</h1>
        <p className="text-gray-600">Подробная информация о выращивании различных культур</p>
      </div>

      {/* Фильтры */}
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-48">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
          <input
            type="text"
            placeholder="Поиск растения..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm"
          />
        </div>

        {['Низкая', 'Средняя', 'Высокая'].map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setFilterDifficulty((prev) => (prev === d ? '' : d))}
            className={`px-3 py-2 rounded-lg text-sm border transition-colors ${
              filterDifficulty === d
                ? getDifficultyColor(d) + ' border-transparent'
                : 'bg-white border-gray-300 hover:bg-gray-50'
            }`}
          >
            {d}
          </button>
        ))}

        <button
          type="button"
          onClick={() => setShowSaved((prev) => !prev)}
          className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm border transition-colors ${
            showSaved ? 'bg-green-50 border-green-500 text-green-700' : 'bg-white border-gray-300 hover:bg-gray-50'
          }`}
        >
          <Bookmark size={16} />
          Сохранённые {savedCount > 0 && `(${savedCount})`}
        </button>
      </div>

      {filtered.length === 0 ? (
        <p className="text-center text-gray-500 py-12">Ничего не найдено</p>
      ) : (
        <div className="grid grid-cols-3 gap-6">
          {filtered.map((plant) => (
            <div
              key={plant.id}
              onClick={() => setSelectedPlant(plant)}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="relative">
                <ImageWithFallback
                  src={plant.image}
                  alt={plant.name}
                  className="w-full h-40 object-cover"
                />
                <button
                  type="button"
                  onClick={(e) => handleSave(e, plant.id)}
                  className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow hover:scale-110 transition-transform"
                >
                  <Bookmark
                    size={16}
                    className={plant.saved ? 'text-green-600 fill-green-600' : 'text-gray-400'}
                  />
                </button>
              </div>
              <div className="p-4">
                <div className="mb-3">
                  <h3 className="text-lg mb-1 text-gray-900">{plant.name}</h3>
                  <p className="text-sm text-gray-500 italic">{plant.latinName}</p>
                </div>

                <div className="space-y-2 mb-3">
                  <div className="flex items-center gap-2 text-sm">
                    <ThermometerSun size={16} className="text-orange-600" />
                    <span className="text-gray-700">Климат:</span>
                    <span className="text-gray-900">{plant.climate}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Droplet size={16} className="text-blue-600" />
                    <span className="text-gray-700">Полив:</span>
                    <span className="text-gray-900">{plant.watering}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Sun size={16} className="text-yellow-600" />
                    <span className="text-gray-700">Свет:</span>
                    <span className="text-gray-900">{plant.sunlight}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Calendar size={16} className="text-green-600" />
                    <span className="text-gray-700">Сезон:</span>
                    <span className="text-gray-900">{plant.season}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-200">
                  <span className={`px-2 py-1 rounded text-xs ${getDifficultyColor(plant.difficulty)}`}>
                    Сложность: {plant.difficulty}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Модалка детали растения */}
      {selectedPlant && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-xl overflow-hidden">
            <div className="relative">
              <ImageWithFallback
                src={selectedPlant.image}
                alt={selectedPlant.name}
                className="w-full h-52 object-cover"
              />
              <button
                onClick={() => setSelectedPlant(null)}
                className="absolute top-3 right-3 bg-white rounded-full p-1.5 shadow"
              >
                <X size={18} className="text-gray-600" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">{selectedPlant.name}</h2>
                  <p className="text-sm text-gray-500 italic">{selectedPlant.latinName}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs ${getDifficultyColor(selectedPlant.difficulty)}`}>
                  {selectedPlant.difficulty}
                </span>
              </div>

              <div className="space-y-3">
                {[
                  { icon: <ThermometerSun size={18} className="text-orange-600" />, label: 'Климат', value: selectedPlant.climate },
                  { icon: <Droplet size={18} className="text-blue-600" />, label: 'Полив', value: selectedPlant.watering },
                  { icon: <Sun size={18} className="text-yellow-600" />, label: 'Освещение', value: selectedPlant.sunlight },
                  { icon: <Calendar size={18} className="text-green-600" />, label: 'Сезон', value: selectedPlant.season },
                ].map(({ icon, label, value }) => (
                  <div key={label} className="flex items-center gap-3 bg-gray-50 rounded-lg px-4 py-2">
                    {icon}
                    <span className="text-gray-500 text-sm w-24">{label}</span>
                    <span className="text-gray-900 text-sm font-medium">{value}</span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={(e) => { handleSave(e, selectedPlant.id); setSelectedPlant(null); }}
                className={`mt-5 w-full py-2 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 ${
                  selectedPlant.saved
                    ? 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    : 'bg-green-600 text-white hover:bg-green-700'
                }`}
              >
                <Bookmark size={18} />
                {selectedPlant.saved ? 'Убрать из сохранённых' : 'Сохранить растение'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}