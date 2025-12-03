import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { CourseDetailPage } from './pages/CourseDetailPage';
import { ApplyPage } from './pages/ApplyPage';
import { AboutPage } from './pages/AboutPage';

export default function App() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    // Simple client-side routing
    const handleLocationChange = () => {
      setCurrentPath(window.location.pathname);
    };

    // Handle navigation
    window.addEventListener('popstate', handleLocationChange);

    // Intercept link clicks for client-side routing
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');
      
      if (anchor && anchor.href && anchor.origin === window.location.origin) {
        e.preventDefault();
        const newPath = anchor.pathname;
        window.history.pushState({}, '', newPath);
        setCurrentPath(newPath);
        window.scrollTo(0, 0);
      }
    };

    document.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      document.removeEventListener('click', handleClick);
    };
  }, []);

  // Route rendering logic
  const renderPage = () => {
    // Course detail pages
    if (currentPath.startsWith('/course/')) {
      const slug = currentPath.replace('/course/', '');
      return <CourseDetailPage slug={slug} />;
    }

    // Other pages
    switch (currentPath) {
      case '/':
        return <HomePage />;
      case '/courses':
        return <CoursesPage />;
      case '/apply':
        return <ApplyPage />;
      case '/about':
        return <AboutPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer />
      <ScrollToTop />
    </div>
  );
}