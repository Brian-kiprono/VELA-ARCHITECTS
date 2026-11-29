import React from 'react';
import { Footer } from './components/footer/Footer';
import { Navbar } from './components/navigation/Navbar';
import { ContactPage } from './pages/ContactPage';
import { DrawingsPage } from './pages/DrawingsPage';
import { ExplorationPage } from './pages/ExplorationPage';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { SecurityPrivacyPage } from './pages/SecurityPrivacyPage';
import { ServicesPage } from './pages/ServicesPage';
import { StudioPage } from './pages/StudioPage';
import { RouterProvider, useRouter } from './utils/router';

class PageErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto max-w-2xl px-6 py-24 text-center space-y-4">
          <h1 className="font-display text-4xl text-[#141413]">View Interrupted</h1>
          <p className="text-sm text-[#5C5953]">
            A rendering module encountered an unexpected condition. Reloading restores full
            architectural presentation.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-5 py-2.5 text-sm font-medium bg-[#141413] text-[#F6F4EF]"
          >
            Reload Application
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

const PageRouterView: React.FC = () => {
  const { pathname, navigate } = useRouter();

  const renderPage = () => {
    if (pathname === '/' || pathname === '') {
      return <HomePage />;
    }
    if (pathname === '/projects') {
      return <ProjectsPage />;
    }
    if (pathname.startsWith('/projects/')) {
      const slug = pathname.replace('/projects/', '').split('/')[0];
      return <ProjectDetailPage slug={slug} />;
    }
    if (pathname === '/exploration') {
      return <ExplorationPage />;
    }
    if (pathname === '/drawings') {
      return <DrawingsPage />;
    }
    if (pathname === '/studio') {
      return <StudioPage />;
    }
    if (pathname === '/services') {
      return <ServicesPage />;
    }
    if (pathname === '/contact') {
      return <ContactPage />;
    }
    if (pathname === '/security-privacy') {
      return <SecurityPrivacyPage />;
    }

    return (
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-24 text-center space-y-5">
        <p className="font-mono-tech text-xs text-[#5C5953]">HTTP 404</p>
        <h1 className="font-display text-4xl sm:text-5xl text-[#141413]">Page Not Found</h1>
        <p className="text-sm text-[#5C5953] max-w-md mx-auto">
          The requested architectural route could not be resolved.
        </p>
        <div>
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              navigate('/');
            }}
            className="inline-flex items-center px-6 py-3 text-sm font-medium bg-[#141413] text-[#F6F4EF] hover:bg-[#1C3D6E] transition-colors"
          >
            Return to Home
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#141413]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#141413] focus:text-[#F6F4EF] focus:text-xs"
      >
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="flex-1">
        <PageErrorBoundary key={pathname}>{renderPage()}</PageErrorBoundary>
      </main>
      {pathname !== '/exploration' && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <RouterProvider>
      <PageRouterView />
    </RouterProvider>
  );
}
