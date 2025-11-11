import { Link, Outlet } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

export default function Layout() {
  const { user, isAuthenticated, logout } = useAuthStore();

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center space-x-8">
              <Link to="/" className="text-2xl font-bold text-primary-600">
                GarmentBrand
              </Link>
              <Link to="/templates" className="text-gray-700 hover:text-primary-600">
                Templates
              </Link>
            </div>

            <div className="flex items-center space-x-4">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" className="text-gray-700 hover:text-primary-600">
                    Dashboard
                  </Link>
                  <Link to="/designs" className="text-gray-700 hover:text-primary-600">
                    My Designs
                  </Link>
                  <Link to="/orders" className="text-gray-700 hover:text-primary-600">
                    Orders
                  </Link>
                  {user?.role === 'ARTIST' && (
                    <Link to="/artist" className="text-gray-700 hover:text-primary-600">
                      Artist Portal
                    </Link>
                  )}
                  {user?.role === 'ADMIN' && (
                    <Link to="/admin" className="text-gray-700 hover:text-primary-600">
                      Admin
                    </Link>
                  )}
                  <button onClick={logout} className="btn-secondary">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn-secondary">
                    Login
                  </Link>
                  <Link to="/register" className="btn-primary">
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center">&copy; 2024 Digital Garment Branding System. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
