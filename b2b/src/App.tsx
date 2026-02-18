import { useState } from 'react';
import { useAuthStore } from './store/authStore';
import { Auth } from './pages/Auth';
import { Layout } from './components/Layout';

// User Pages
import { UserDashboard } from './pages/user/UserDashboard';
import { ScanBin } from './pages/user/ScanBin';
import { Wallet } from './pages/user/Wallet';
import { Rewards } from './pages/user/Rewards';
import { History } from './pages/user/History';
import { Profile } from './pages/user/Profile';

// Role Dashboards
import { ModeratorDashboard } from './pages/moderator/ModeratorDashboard';
import { CollectorDashboard } from './pages/collector/CollectorDashboard';
import { AdminDashboard } from './pages/admin/AdminDashboard';

// Additional Pages
import { ModeratorPages } from './pages/moderator/ModeratorPages';
import { CollectorPages } from './pages/collector/CollectorPages';
import { AdminPages } from './pages/admin/AdminPages';

export function App() {
  const { isAuthenticated, user } = useAuthStore();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (!isAuthenticated) {
    return <Auth onSuccess={() => setCurrentPage('dashboard')} />;
  }

  const renderUserPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <UserDashboard />;
      case 'scan':
        return <ScanBin />;
      case 'wallet':
        return <Wallet />;
      case 'rewards':
        return <Rewards />;
      case 'history':
        return <History />;
      case 'profile':
        return <Profile />;
      default:
        return <UserDashboard />;
    }
  };

  const renderModeratorPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <ModeratorDashboard />;
      case 'verification':
        return <ModeratorPages page="verification" />;
      case 'fraud':
        return <ModeratorPages page="fraud" />;
      case 'analytics':
        return <ModeratorPages page="analytics" />;
      case 'reports':
        return <ModeratorPages page="reports" />;
      default:
        return <ModeratorDashboard />;
    }
  };

  const renderCollectorPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <CollectorDashboard />;
      case 'map':
        return <CollectorPages page="map" />;
      case 'tasks':
        return <CollectorPages page="tasks" />;
      case 'routes':
        return <CollectorPages page="routes" />;
      case 'alerts':
        return <CollectorPages page="alerts" />;
      case 'proof':
        return <CollectorPages page="proof" />;
      case 'shift':
        return <CollectorPages page="shift" />;
      default:
        return <CollectorDashboard />;
    }
  };

  const renderAdminPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <AdminDashboard />;
      case 'users':
        return <AdminPages page="users" />;
      case 'bins':
        return <AdminPages page="bins" />;
      case 'rewards':
        return <AdminPages page="rewards" />;
      case 'credits':
        return <AdminPages page="credits" />;
      case 'analytics':
        return <AdminPages page="analytics" />;
      case 'logs':
        return <AdminPages page="logs" />;
      case 'settings':
        return <AdminPages page="settings" />;
      default:
        return <AdminDashboard />;
    }
  };

  const renderPage = () => {
    if (!user) return null;

    switch (user.role) {
      case 'user':
        return renderUserPage();
      case 'moderator':
        return renderModeratorPage();
      case 'collector':
        return renderCollectorPage();
      case 'admin':
        return renderAdminPage();
      default:
        return <UserDashboard />;
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      {renderPage()}
    </Layout>
  );
}
