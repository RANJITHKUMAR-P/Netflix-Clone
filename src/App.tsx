import {
  createBrowserRouter,
  createRoutesFromElements,
  Link,
  Navigate,
  Outlet,
  Route,
  RouterProvider,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./common/auth";
import Browse from "./pages/browse";
import Login from "./pages/login";
import Registration from "./pages/registration";
import Profiles from "./components/profiles";
import Layout from "./components/layout";
import ProfilesProvider from "./common/profiles-context";
// import ErrorBoundary from "./reducer/ErrorBoundary";

function ProtectedRoute({ children }: { children: React.ReactElement }) {
  const { user, loading } = useAuth();

  if (loading) {
    return <div className="grid h-screen place-items-center">Loading...</div>;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function AppRouter() {
  const { loading } = useAuth();

  const router = createBrowserRouter(
    createRoutesFromElements(
      <>
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Outlet />
            </ProtectedRoute>
          }
        
        >
          <Route index element={<Profiles />} />
          <Route path="ManageProfiles" element={<Profiles edit />} />
          <Route path="browse" element={<Layout />}>
            <Route index element={<Browse />} />
          </Route>
          <Route path="latest" element={<Layout />}>
            <Route index element={<h1>Latest</h1>} />
          </Route>
        </Route>
        <Route
          path="/login"
          element={<Login />}
        
        />
        <Route
          path="/register"
          element={<Registration />}
      
        />
        <Route
          path="*"
          element={
            <div className="min-h-screen flex flex-col items-center justify-center bg-black text-white">
              <h1 className="text-4xl font-bold mb-4">Welcome</h1>
              <p className="text-xl mb-6">The Welcome page </p>
              <Link
                to="/"
                className="px-6 py-3 bg-netflixRed rounded-md font-medium hover:bg-red-700 transition-colors"
              >
                Go to Home
              </Link>
            </div>
          }
        />
      </>
    )
  );

  return loading ? (
    <div className="grid h-screen place-items-center">Loading...</div>
  ) : (
    <RouterProvider router={router} />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ProfilesProvider>
        <AppRouter />
      </ProfilesProvider>
    </AuthProvider>
  );
}