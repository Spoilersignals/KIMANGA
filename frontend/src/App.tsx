import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import Layout from './components/Layout';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import VerifyEmail from './pages/VerifyEmail';
import Dashboard from './pages/Dashboard';
import DesignEditor from './pages/DesignEditor';
import MyDesigns from './pages/MyDesigns';
import MyOrders from './pages/MyOrders';
import CreateOrder from './pages/CreateOrder';
import OrderPayment from './pages/OrderPayment';
import Templates from './pages/Templates';
import ArtistDashboard from './pages/ArtistDashboard';
import ArtistOrders from './pages/ArtistOrders';
import AdminDashboard from './pages/AdminDashboard';

function PrivateRoute({ children, roles }: { children: React.ReactNode; roles?: string[] }) {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (roles && user && !roles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="verify-email" element={<VerifyEmail />} />
          <Route path="templates" element={<Templates />} />
          
          <Route
            path="dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="designs"
            element={
              <PrivateRoute>
                <MyDesigns />
              </PrivateRoute>
            }
          />
          <Route
            path="designs/new"
            element={
              <PrivateRoute>
                <DesignEditor />
              </PrivateRoute>
            }
          />
          <Route
            path="designs/:id/edit"
            element={
              <PrivateRoute>
                <DesignEditor />
              </PrivateRoute>
            }
          />
          <Route
            path="orders"
            element={
              <PrivateRoute>
                <MyOrders />
              </PrivateRoute>
            }
          />
          <Route
            path="orders/new"
            element={
              <PrivateRoute>
                <CreateOrder />
              </PrivateRoute>
            }
          />
          <Route
            path="orders/:id/payment"
            element={
              <PrivateRoute>
                <OrderPayment />
              </PrivateRoute>
            }
          />
          <Route
            path="artist"
            element={
              <PrivateRoute roles={['ARTIST', 'ADMIN']}>
                <ArtistDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="artist/orders"
            element={
              <PrivateRoute roles={['ARTIST', 'ADMIN']}>
                <ArtistOrders />
              </PrivateRoute>
            }
          />
          <Route
            path="admin/*"
            element={
              <PrivateRoute roles={['ADMIN']}>
                <AdminDashboard />
              </PrivateRoute>
            }
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
