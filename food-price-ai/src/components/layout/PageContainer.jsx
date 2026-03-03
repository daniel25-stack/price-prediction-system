import { useLocation } from 'react-router-dom';
import TopNavBar from './TopNavBar';
import Footer from './Footer';

export default function PageContainer({ children }) {
  const { key } = useLocation();

  return (
    <div className="min-h-screen flex flex-col bg-bg-page">
      <TopNavBar />
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div key={key} className="page-enter">
          {children}
        </div>
      </main>
      <Footer />
    </div>
  );
}
