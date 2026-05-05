import { useState } from 'react';
import { Navigation } from './components/Navigation';
import { HomePage } from './components/HomePage';
import { ForumPage } from './components/ForumPage';
import { JournalsPage } from './components/JournalsPage';
import { PlantsPage } from './components/PlantsPage';
import { SearchPage } from './components/SearchPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage onTabChange={setActiveTab} />;
      case 'forum':
        return <ForumPage />;
      case 'journals':
        return <JournalsPage />;
      case 'plants':
        return <PlantsPage />;
      case 'search':
        return <SearchPage />;
      default:
        return <HomePage onTabChange={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation activeTab={activeTab} onTabChange={setActiveTab} />
      {renderContent()}
    </div>
  );
}