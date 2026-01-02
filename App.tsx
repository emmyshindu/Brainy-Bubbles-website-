
import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CharactersPage from './pages/CharactersPage';
import VideosPage from './pages/VideosPage';
import AfricaPage from './pages/AfricaPage';
import GalleryPage from './pages/GalleryPage';
import StoriesPage from './pages/StoriesPage';
import EventsPage from './pages/EventsPage';
import ParentsPage from './pages/ParentsPage';
import GamesPage from './pages/GamesPage';
import Bubbles from './components/Bubbles';
import { Page } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('Home');

  const navigate = useCallback((page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'Home':
        return <HomePage navigate={navigate} />;
      case 'Characters':
        return <CharactersPage />;
      case 'Videos':
        return <VideosPage />;
      case 'Explore Africa':
        return <AfricaPage />;
      case 'Gallery':
        return <GalleryPage />;
      case 'Stories':
        return <StoriesPage />;
      case 'Events':
        return <EventsPage />;
      case 'Parents':
        return <ParentsPage />;
      case 'Games':
        return <GamesPage />;
      default:
        return <HomePage navigate={navigate} />;
    }
  };

  return (
    <div className="bg-sky-100 min-h-screen text-gray-800 overflow-x-hidden relative">
      <Bubbles />
      <Header navigate={navigate} currentPage={currentPage} />
      <main className="pt-20 md:pt-24 relative z-10">
        {renderPage()}
      </main>
      <Footer />
    </div>
  );
};

export default App;
