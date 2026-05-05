import { TrendingUp, Users, Calendar, Award } from 'lucide-react';

interface HomePageProps {
  onTabChange: (tab: string) => void;
}

export function HomePage({ onTabChange }: HomePageProps) {
  const stats = [
    { icon: Users, label: 'Садоводов', value: '12,450', color: 'bg-blue-100 text-blue-600' },
    { icon: TrendingUp, label: 'Советов', value: '8,320', color: 'bg-green-100 text-green-600' },
    { icon: Calendar, label: 'Событий', value: '156', color: 'bg-purple-100 text-purple-600' },
    { icon: Award, label: 'Экспертов', value: '89', color: 'bg-orange-100 text-orange-600' },
  ];

  const recentPosts = [
    {
      id: 1,
      title: 'Как защитить томаты от фитофтороза в дождливое лето',
      author: 'Мария Садовникова',
      replies: 23,
      views: 1240,
      category: 'Овощи',
      tab: 'forum',
      time: '2 часа назад'
    },
    {
      id: 2,
      title: 'Лучшие сорта роз для климата средней полосы',
      author: 'Петр Цветочников',
      replies: 45,
      views: 2890,
      category: 'Цветы',
      tab: 'plants',
      time: '5 часов назад'
    },
    {
      id: 3,
      title: 'Осенняя обрезка плодовых деревьев: пошаговая инструкция',
      author: 'Елена Фруктова',
      replies: 67,
      views: 4120,
      category: 'Сад',
      tab: 'journals',
      time: '1 день назад'
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl mb-2">Добро пожаловать в СадОгород!</h1>
        <p className="text-gray-600">Платформа обмена садоводческими советами, знаниями и опытом</p>
      </div>

      {/* Статистика — клик ведёт на соответствующий раздел */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg p-6 border border-gray-200">
            <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center mb-3`}>
              <stat.icon size={24} />
            </div>
            <div className="text-2xl mb-1">{stat.value}</div>
            <div className="text-gray-600 text-sm">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">Популярные обсуждения</h2>
          <button
            type="button"
            onClick={() => onTabChange('forum')}
            className="text-sm text-green-600 hover:text-green-700 hover:underline"
          >
            Все обсуждения →
          </button>
        </div>

        <div className="space-y-4">
          {recentPosts.map((post) => (
            <div key={post.id} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <button
                      type="button"
                      onClick={() => onTabChange(post.tab)}
                      className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded hover:bg-green-200 transition-colors"
                    >
                      {post.category}
                    </button>
                    <span className="text-gray-500 text-sm">{post.time}</span>
                  </div>
                  <h3
                    onClick={() => onTabChange(post.tab)}
                    className="text-lg mb-1 text-gray-900 hover:text-green-600 cursor-pointer transition-colors"
                  >
                    {post.title}
                  </h3>
                  <div className="flex items-center gap-4 text-sm text-gray-600">
                    <span>Автор: {post.author}</span>
                    <span>💬 {post.replies} ответов</span>
                    <span>👁 {post.views} просмотров</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Быстрые ссылки */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        {[
          { label: '🌿 База растений', tab: 'plants', desc: 'Найдите информацию о любом растении' },
          { label: '📔 Журналы', tab: 'journals', desc: 'Читайте дневники опытных садоводов' },
          { label: '🔍 Поиск по климату', tab: 'search', desc: 'Подберите растения для вашего региона' },
        ].map((item) => (
          <button
            key={item.tab}
            type="button"
            onClick={() => onTabChange(item.tab)}
            className="bg-white rounded-lg border border-gray-200 p-5 text-left hover:shadow-md hover:border-green-300 transition-all"
          >
            <div className="text-lg mb-1">{item.label}</div>
            <p className="text-sm text-gray-500">{item.desc}</p>
          </button>
        ))}
      </div>
    </div>
  );
}