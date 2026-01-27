import { Suspense, lazy, ReactElement } from "react";
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useParams } from "react-router-dom";
import Layout from "./components/layout/Layout";
import { AuthProvider, useAuth, AppRole } from "./context/AuthContext";
import { CartProvider } from "./context/CartContext";

const HomePage = lazy(() => import("./pages/HomePage"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const ProductDetailPage = lazy(() => import("./pages/ProductDetailPage"));
const CartPage = lazy(() => import("./pages/CartPage"));
const CheckoutPage = lazy(() => import("./pages/CheckoutPage"));
const BuyerDashboardPage = lazy(() => import("./pages/BuyerDashboardPage"));
const BuyerRFQPage = lazy(() => import("./pages/BuyerRFQPage"));
const SupplierDashboardPage = lazy(() => import("./pages/SupplierDashboardPage"));
const AdminDashboardPage = lazy(() => import("./pages/AdminDashboardPage"));
const LoginPage = lazy(() => import("./pages/LoginPage"));
const RegisterPage = lazy(() => import("./pages/RegisterPage"));
const VerifyEmailPage = lazy(() => import("./pages/VerifyEmailPage"));

const LoadingScreen = ({ message = "Đang tải dữ liệu..." }: { message?: string }) => (
  <div className="flex min-h-[200px] items-center justify-center text-sm text-slate-500">{message}</div>
);

const LayoutWrapper = () => (
  <Layout>
    <Outlet />
  </Layout>
);

interface ProtectedRouteProps {
  role?: AppRole;
  children: ReactElement;
}

const ProtectedRoute = ({ role, children }: ProtectedRouteProps) => {
  const { user, role: currentRole, isAuthenticating } = useAuth();
  const location = useLocation();

  if (isAuthenticating) {
    return <LoadingScreen message="Đang xác thực phiên đăng nhập..." />;
  }

  if (!user || (role && currentRole !== role)) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
};

const ProductDetailRoute = () => {
  const { id } = useParams();
  if (!id) {
    return <Navigate to="/products" replace />;
  }
  return <ProductDetailPage productId={id} />;
};

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>
          <Suspense fallback={<LoadingScreen message="Đang tải giao diện Material Hub..." />}>
            <Routes>
              <Route element={<LayoutWrapper />}>
                <Route index element={<HomePage />} />
                <Route path="products" element={<ProductsPage />} />
                <Route path="products/:id" element={<ProductDetailRoute />} />
                <Route path="cart" element={<CartPage />} />
                <Route path="checkout" element={<CheckoutPage />} />
                <Route
                  path="my-account"
                  element={
                    <ProtectedRoute role="buyer">
                      <BuyerDashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="my-account/rfq"
                  element={
                    <ProtectedRoute role="buyer">
                      <BuyerRFQPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="supplier/*"
                  element={
                    <ProtectedRoute role="supplier">
                      <SupplierDashboardPage />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="admin/*"
                  element={
                    <ProtectedRoute role="admin">
                      <AdminDashboardPage />
                    </ProtectedRoute>
                  }
                />
              </Route>

              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/verify-email" element={<VerifyEmailPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
