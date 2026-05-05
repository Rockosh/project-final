import { useState } from 'react';
import { MessageSquare, TrendingUp, Pin, Clock, X, Plus, Send } from 'lucide-react';

export function ForumPage() {
  const [categories, setCategories] = useState([
    { name: 'Овощеводство', topics: 245, posts: 3421, color: 'bg-green-100 text-green-700' },
    { name: 'Цветоводство', topics: 189, posts: 2890, color: 'bg-pink-100 text-pink-700' },
    { name: 'Садоводство', topics: 312, posts: 4567, color: 'bg-orange-100 text-orange-700' },
    { name: 'Болезни и вредители', topics: 156, posts: 2134, color: 'bg-red-100 text-red-700' },
    { name: 'Инструменты и техника', topics: 98, posts: 1456, color: 'bg-blue-100 text-blue-700' },
  ]);

  const [threads, setThreads] = useState([
    {
      id: 1,
      title: 'Какие удобрения лучше использовать для томатов?',
      author: 'Иван Огородников',
      category: 'Овощеводство',
      replies: 34,
      views: 567,
      lastReply: '10 мин назад',
      isPinned: true,
      isHot: true,
      messages: [
        { author: 'Иван Огородников', text: 'Подскажите, какие удобрения лучше для томатов?', time: '10 мин назад' },
        { author: 'Мария Садовая', text: 'Я использую азофоску — отличный результат!', time: '5 мин назад' },
      ],
    },
    {
      id: 2,
      title: 'Пошаговая инструкция по выращиванию роз из черенков',
      author: 'Анна Розарий',
      category: 'Цветоводство',
      replies: 56,
      views: 1234,
      lastReply: '1 час назад',
      isPinned: false,
      isHot: true,
      messages: [
        { author: 'Анна Розарий', text: 'Делюсь инструкцией по черенкованию роз...', time: '1 час назад' },
      ],
    },
    {
      id: 3,
      title: 'Борьба с тлей на плодовых деревьях',
      author: 'Сергей Садовод',
      category: 'Болезни и вредители',
      replies: 23,
      views: 890,
      lastReply: '3 часа назад',
      isPinned: false,
      isHot: false,
      messages: [
        { author: 'Сергей Садовод', text: 'Замучила тля на яблонях, что делать?', time: '3 часа назад' },
      ],
    },
  ]);

  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedThread, setSelectedThread] = useState<typeof threads[0] | null>(null);
  const [showNewThread, setShowNewThread] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Овощеводство');
  const [newMessage, setNewMessage] = useState('');
  const [replyText, setReplyText] = useState('');

  const filteredThreads = selectedCategory
    ? threads.filter((t) => t.category === selectedCategory)
    : threads;

  const handleOpenThread = (thread: typeof threads[0]) => {
    setSelectedThread({ ...thread, views: thread.views + 1 });
    setThreads((prev) =>
      prev.map((t) => (t.id === thread.id ? { ...t, views: t.views + 1 } : t))
    );
  };

  const handleReply = () => {
    if (!replyText.trim() || !selectedThread) return;
    const newMsg = { author: 'Вы', text: replyText, time: 'Только что' };
    setThreads((prev) =>
      prev.map((t) =>
        t.id === selectedThread.id
          ? { ...t, replies: t.replies + 1, messages: [...t.messages, newMsg], lastReply: 'Только что' }
          : t
      )
    );
    setSelectedThread((prev) =>
      prev ? { ...prev, replies: prev.replies + 1, messages: [...prev.messages, newMsg] } : prev
    );
    setReplyText('');
  };

  const handleCreateThread = () => {
    if (!newTitle.trim() || !newMessage.trim()) return;
    const thread = {
      id: Date.now(),
      title: newTitle,
      author: 'Вы',
      category: newCategory,
      replies: 0,
      views: 0,
      lastReply: 'Только что',
      isPinned: false,
      isHot: false,
      messages: [{ author: 'Вы', text: newMessage, time: 'Только что' }],
    };
    setThreads((prev) => [thread, ...prev]);
    setCategories((prev) =>
      prev.map((c) => (c.name === newCategory ? { ...c, topics: c.topics + 1, posts: c.posts + 1 } : c))
    );
    setNewTitle('');
    setNewMessage('');
    setShowNewThread(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Форум садоводов</h1>
        <p className="text-gray-600">Обсуждения, вопросы и советы от опытных садоводов</p>
      </div>

      {/* Категории */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        {categories.map((category, index) => (
          <div
            key={index}
            onClick={() =>
              setSelectedCategory((prev) => (prev === category.name ? null : category.name))
            }
            className={`bg-white rounded-lg border-2 p-5 hover:shadow-md transition-all cursor-pointer ${
              selectedCategory === category.name ? 'border-green-500' : 'border-gray-200'
            }`}
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg mb-1">{category.name}</h3>
                <div className="flex items-center gap-3 text-sm text-gray-600">
                  <span>📝 {category.topics} тем</span>
                  <span>💬 {category.posts} сообщений</span>
                </div>
              </div>
              <div className={`w-12 h-12 rounded-lg ${category.color} flex items-center justify-center`}>
                <MessageSquare size={24} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Кнопка новой темы */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl">
          {selectedCategory ? `Темы: ${selectedCategory}` : 'Последние обсуждения'}
        </h2>
        <button
          type="button"
          onClick={() => setShowNewThread(true)}
          className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
        >
          <Plus size={18} />
          Новая тема
        </button>
      </div>

      {/* Список тем */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="divide-y divide-gray-200">
          {filteredThreads.length === 0 ? (
            <p className="p-6 text-center text-gray-500">Тем в этой категории пока нет</p>
          ) : (
            filteredThreads.map((thread) => (
              <div
                key={thread.id}
                onClick={() => handleOpenThread(thread)}
                className="p-4 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      {thread.isPinned && <Pin size={16} className="text-green-600" />}
                      {thread.isHot && <TrendingUp size={16} className="text-orange-600" />}
                      <span className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded">{thread.category}</span>
                    </div>
                    <h3 className="text-lg mb-2 text-gray-900 hover:text-green-600">{thread.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span>👤 {thread.author}</span>
                      <span>💬 {thread.replies} ответов</span>
                      <span>👁 {thread.views} просмотров</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-500">
                    <Clock size={16} />
                    <span>{thread.lastReply}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Модалка темы */}
      {selectedThread && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-xl flex flex-col max-h-[80vh]">
            <div className="flex items-start justify-between p-5 border-b border-gray-200">
              <div>
                <h2 className="text-lg font-bold text-gray-900">{selectedThread.title}</h2>
                <span className="text-xs px-2 py-1 bg-gray-100 rounded text-gray-600">{selectedThread.category}</span>
              </div>
              <button onClick={() => setSelectedThread(null)}>
                <X size={20} className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 flex flex-col gap-4">
              {selectedThread.messages.map((msg, i) => (
                <div key={i} className="flex flex-col gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-sm text-gray-800">{msg.author}</span>
                    <span className="text-xs text-gray-400">{msg.time}</span>
                  </div>
                  <p className="text-gray-700 bg-gray-50 rounded-lg px-4 py-2 text-sm">{msg.text}</p>
                </div>
              ))}
            </div>

            <div className="p-4 border-t border-gray-200 flex gap-2">
              <input
                type="text"
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleReply()}
                placeholder="Написать ответ..."
                className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                type="button"
                onClick={handleReply}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
              >
                <Send size={18} />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Модалка новой темы */}
      {showNewThread && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Новая тема</h2>
              <button onClick={() => setShowNewThread(false)}>
                <X size={20} className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>
            <div className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Заголовок темы"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <select
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                {categories.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
              <textarea
                placeholder="Текст первого сообщения..."
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                rows={4}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
              />
              <button
                type="button"
                onClick={handleCreateThread}
                className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                Создать тему
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}