import { Routes, Route } from 'react-router-dom';
import { Outlet } from 'react-router-dom';

// --- PUBLIC PAGES ---
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductDetails from './pages/ProductDetails';
import CartPage from './pages/CartPage';
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import AboutPage from './pages/AboutPage'
import NotFound from './pages/NotFound';

// --- ADMIN PAGES ---
import AdminLayout from './admin/layout/AdminLayout';
import Dashboard from './admin/pages/Dashboard';
import ManageProducts from './admin/pages/ManageProducts';
import ManageOrders from './admin/pages/ManageOrders';
import ManageComments from './admin/pages/ManageComments';
import UserList from './admin/pages/UserList';

import ProtectedRoute from './components/ProtectedRoute'
// --- COMPONENTS ---
import Navbar from './components/Navbar';
import Footer from './components/Footer';

const PublicLayout = () => (
  <div className="app-container flex flex-col min-h-screen">
    <Navbar />
    <main className="flex-grow">
      <Outlet /> {/* This is where the public pages will render */}
    </main>
    <Footer />
  </div>
);

// ... other imports
import ProfilePage from './pages/ProfilePage'; // 1. Import the page
import PrivacyPage from './pages/PrivacyPage';
import TermsPage from './pages/TermsPage';
import DeliveryPage from './pages/DeliveryPage';

function App() {
  return (
    <Routes>
      {/* PUBLIC ROUTES (With Navbar and Footer) */}
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/category/:id" element={<CategoryPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/product/:id" element={<ProductDetails />} />
        <Route path='/privacy' element={<PrivacyPage/>}/>
        <Route path='/terms' element={<TermsPage/>}/>
        <Route path='/delivery' element={<DeliveryPage/>}/>
        <Route path='/about' element={<AboutPage/>}/>

        {/* 2. ADD THE PROTECTED PROFILE ROUTE HERE */}
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute adminOnly={false}>
              <ProfilePage />
            </ProtectedRoute>
          } 
        />

        <Route path="*" element={<NotFound />} />
      </Route>

      {/* ADMIN ROUTES */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute adminOnly={true}>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<Dashboard />} />
        <Route path="products" element={<ManageProducts />} />
        <Route path="comments" element={<ManageComments />} />
        <Route path="orders" element={<ManageOrders />} />
        <Route path="users" element={<UserList />} />
      </Route>
    </Routes>
  );
}

export default App;