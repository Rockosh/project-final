import { useState } from 'react';
import { BookOpen, Calendar, User, Heart, X, Plus } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function JournalsPage() {
  const [journals, setJournals] = useState([
    {
      id: 1,
      title: 'Мой первый год в огородничестве',
      author: 'Елена Начинающая',
      date: '15 апреля 2026',
      entries: 24,
      likes: 156,
      liked: false,
      preview: 'Решила завести свой огород и документировать все этапы. От посева семян до первого урожая...',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      title: 'Сезон томатов 2026: эксперименты с новыми сортами',
      author: 'Петр Томатович',
      date: '20 марта 2026',
      entries: 42,
      likes: 289,
      liked: false,
      preview: 'В этом году испытываю 12 новых сортов томатов. Веду подробные записи о каждом...',
      image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      title: 'Розарий моей мечты',
      author: 'Мария Розовая',
      date: '5 мая 2026',
      entries: 18,
      likes: 412,
      liked: false,
      preview: 'Создаю розарий с нуля. Планирование, подготовка почвы, выбор сортов...',
      image: 'https://images.unsplash.com/photo-1518709766631-a6a7f45921c3?w=400&h=300&fit=crop'
    },
    {
      id: 4,
      title: 'Органическое земледелие: мой путь',
      author: 'Андрей Эко',
      date: '1 февраля 2026',
      entries: 56,
      likes: 523,
      liked: false,
      preview: 'Перешел на полностью органические методы. Компост, сидераты, биопрепараты...',
      image: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400&h=300&fit=crop'
    },
  ]);

  const [showMyJournals, setShowMyJournals] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedJournal, setSelectedJournal] = useState<typeof journals[0] | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newPreview, setNewPreview] = useState('');

  const myJournals = journals.filter((j) => j.author === 'Вы');

  const handleLike = (e: React.MouseEvent, id: number) => {
    e.stopPropagation();
    setJournals((prev) =>
      prev.map((j) =>
        j.id === id
          ? { ...j, liked: !j.liked, likes: j.liked ? j.likes - 1 : j.likes + 1 }
          : j
      )
    );
  };

  const handleCreate = () => {
    if (!newTitle.trim()) return;
    const newJournal = {
      id: Date.now(),
      title: newTitle,
      author: 'Вы',
      date: new Date().toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' }),
      entries: 0,
      likes: 0,
      liked: false,
      preview: newPreview || 'Новый журнал',
      image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
    };
    setJournals((prev) => [newJournal, ...prev]);
    setNewTitle('');
    setNewPreview('');
    setShowCreateModal(false);
  };

  const displayedJournals = showMyJournals ? myJournals : journals;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Садовые журналы</h1>
        <p className="text-gray-600">Личные дневники садоводов: опыт, наблюдения и результаты</p>
      </div>

      <div className="mb-6 flex gap-3">
        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus size={18} />
          Создать журнал
        </button>
        <button
          type="button"
          onClick={() => setShowMyJournals((prev) => !prev)}
          className={`px-4 py-2 rounded-lg border transition-colors ${
            showMyJournals
              ? 'bg-green-50 border-green-600 text-green-700'
              : 'bg-white border-gray-300 hover:bg-gray-50'
          }`}
        >
          Мои журналы {showMyJournals && `(${myJournals.length})`}
        </button>
      </div>

      {displayedJournals.length === 0 ? (
        <p className="text-gray-500 text-center py-12">У вас пока нет журналов. Создайте первый!</p>
      ) : (
        <div className="grid grid-cols-2 gap-6">
          {displayedJournals.map((journal) => (
            <div
              key={journal.id}
              onClick={() => setSelectedJournal(journal)}
              className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow cursor-pointer"
            >
              <ImageWithFallback
                src={journal.image}
                alt={journal.title}
                className="w-full h-48 object-cover"
              />
              <div className="p-5">
                <h3 className="text-xl mb-2 text-gray-900 hover:text-green-600">{journal.title}</h3>
                <p className="text-gray-600 mb-4 text-sm">{journal.preview}</p>

                <div className="flex items-center gap-3 mb-4 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <User size={16} />
                    <span>{journal.author}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Calendar size={16} />
                    <span>{journal.date}</span>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                  <span className="text-sm text-gray-600">📝 {journal.entries} записей</span>
                  <button
                    type="button"
                    onClick={(e) => handleLike(e, journal.id)}
                    className="flex items-center gap-2 text-sm transition-colors hover:scale-110"
                  >
                    <Heart
                      size={16}
                      className={journal.liked ? 'text-red-500 fill-red-500' : 'text-gray-400'}
                    />
                    <span className={journal.liked ? 'text-red-500' : 'text-gray-600'}>
                      {journal.likes}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Модалка просмотра журнала */}
      {selectedJournal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-xl overflow-hidden">
            <ImageWithFallback
              src={selectedJournal.image}
              alt={selectedJournal.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <h2 className="text-xl font-bold text-gray-900">{selectedJournal.title}</h2>
                <button onClick={() => setSelectedJournal(null)}>
                  <X size={20} className="text-gray-500 hover:text-gray-700" />
                </button>
              </div>
              <p className="text-gray-600 mb-4">{selectedJournal.preview}</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span><User size={14} className="inline mr-1" />{selectedJournal.author}</span>
                <span><Calendar size={14} className="inline mr-1" />{selectedJournal.date}</span>
                <span>📝 {selectedJournal.entries} записей</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Модалка создания журнала */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Новый журнал</h2>
              <button onClick={() => setShowCreateModal(false)}>
                <X size={20} className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Название журнала"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <textarea
                placeholder="Краткое описание..."
                value={newPreview}
                onChange={(e) => setNewPreview(e.target.value)}
                rows={3}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              />
              <button
                type="button"
                onClick={handleCreate}
                className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Создать
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}