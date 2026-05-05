import { useState } from 'react';
import { Home, MessageSquare, BookOpen, Leaf, Search, User, X, LogOut } from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

interface UserData {
  name: string;
  email: string;
  password: string;
}

export function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const [showModal, setShowModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [currentUser, setCurrentUser] = useState<UserData | null>(() => {
    const saved = localStorage.getItem('currentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const tabs = [
    { id: 'home', label: 'Главная', icon: Home },
    { id: 'forum', label: 'Форум', icon: MessageSquare },
    { id: 'journals', label: 'Журналы', icon: BookOpen },
    { id: 'plants', label: 'Растения', icon: Leaf },
    { id: 'search', label: 'Поиск', icon: Search },
  ];

  const handleLogin = () => {
    setError('');
    if (!email || !password) {
      setError('Заполните все поля');
      return;
    }
    const users: UserData[] = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find((u) => u.email === email && u.password === password);
    if (!user) {
      setError('Неверный email или пароль');
      return;
    }
    localStorage.setItem('currentUser', JSON.stringify(user));
    setCurrentUser(user);
    setShowModal(false);
    setEmail('');
    setPassword('');
  };

  const handleRegister = () => {
    setError('');
    if (!name || !email || !password) {
      setError('Заполните все поля');
      return;
    }
    if (password.length < 6) {
      setError('Пароль минимум 6 символов');
      return;
    }
    const users: UserData[] = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find((u) => u.email === email)) {
      setError('Этот email уже зарегистрирован');
      return;
    }
    const newUser = { name, email, password };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    setCurrentUser(newUser);
    setShowModal(false);
    setName('');
    setEmail('');
    setPassword('');
  };

  const handleLogout = () => {
    localStorage.removeItem('currentUser');
    setCurrentUser(null);
  };

  const openModal = (login: boolean) => {
    setIsLogin(login);
    setError('');
    setEmail('');
    setPassword('');
    setName('');
    setShowModal(true);
  };

  return (
    <>
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Leaf className="text-green-600" size={32} />
              <span className="font-bold text-xl text-gray-900">СадОгород</span>
            </div>

            <div className="flex gap-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    activeTab === tab.id
                      ? 'bg-green-100 text-green-700'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <tab.icon size={20} />
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            {currentUser ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-700 font-medium">👤 {currentUser.name}</span>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex items-center gap-1 px-3 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors text-sm"
                >
                  <LogOut size={16} />
                  Выйти
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => openModal(true)}
                  className="px-4 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-50 transition-colors text-sm"
                >
                  Войти
                </button>
                <button
                  type="button"
                  onClick={() => openModal(false)}
                  className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
                >
                  <User size={18} />
                  Регистрация
                </button>
              </div>
            )}
          </div>
        </div>
      </nav>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-gray-900">
                {isLogin ? 'Войти' : 'Регистрация'}
              </h2>
              <button onClick={() => setShowModal(false)}>
                <X size={20} className="text-gray-500 hover:text-gray-700" />
              </button>
            </div>

            {/* Переключатель */}
            <div className="flex rounded-lg bg-gray-100 p-1 mb-4">
              <button
                type="button"
                onClick={() => { setIsLogin(true); setError(''); }}
                className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isLogin ? 'bg-white text-gray-900 shadow' : 'text-gray-500'
                }`}
              >
                Войти
              </button>
              <button
                type="button"
                onClick={() => { setIsLogin(false); setError(''); }}
                className={`flex-1 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  !isLogin ? 'bg-white text-gray-900 shadow' : 'text-gray-500'
                }`}
              >
                Регистрация
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {!isLogin && (
                <input
                  type="text"
                  placeholder="Ваше имя"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              )}
              <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <input
                type="password"
                placeholder={isLogin ? 'Пароль' : 'Пароль (минимум 6 символов)'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (isLogin ? handleLogin() : handleRegister())}
                className="border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}

              <button
                type="button"
                onClick={isLogin ? handleLogin : handleRegister}
                className="bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition-colors font-medium"
              >
                {isLogin ? 'Войти' : 'Зарегистрироваться'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}