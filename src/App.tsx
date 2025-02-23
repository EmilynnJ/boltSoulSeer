import React, { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './store/authStore';
import Navigation from './components/Navigation';
import LoadingSpinner from './components/LoadingSpinner';

// Import Home component directly instead of lazy loading it
import Home from './pages/Home';

// Lazy load other pages
const Auth = React.lazy(() => import('./pages/Auth'));
const Readings = React.lazy(() => import('./pages/Readings'));
const Dashboard = React.lazy(() => import('./pages/Dashboard'));
const LiveStreams = React.lazy(() => import('./pages/LiveStreams'));
const Shop = React.lazy(() => import('./pages/Shop'));
const Community = React.lazy(() => import('./pages/Community'));
const Messages = React.lazy(() => import('./pages/Messages'));
const About = React.lazy(() => import('./pages/About'));
const Readers = React.lazy(() => import('./pages/Readers'));
const Socials = React.lazy(() => import('./pages/Socials'));
const Discord = React.lazy(() => import('./pages/Discord'));
const Patreon = React.lazy(() => import('./pages/Patreon'));
const Policies = React.lazy(() => import('./pages/Policies'));
const Help = React.lazy(() => import('./pages/Help'));
const Apply = React.lazy(() => import('./pages/Apply'));
const Settings = React.lazy(() => import('./pages/Settings'));
const Favorites = React.lazy(() => import('./pages/Favorites'));
const Gifts = React.lazy(() => import('./pages/Gifts'));

// Import fonts
import '@fontsource/alex-brush';
import '@fontsource/playfair-display';

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuthStore();
  return user ? <>{children}</> : <Navigate to="/auth" />;
};

function App() {
  return (
    <Router>
      <div className="flex flex-col min-h-screen">
        <Navigation />
        <main className="flex-1 pt-16">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Auth />
              </Suspense>
            } />
            <Route path="/readings" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Readings />
              </Suspense>
            } />
            <Route path="/readers" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Readers />
              </Suspense>
            } />
            <Route path="/about" element={
              <Suspense fallback={<LoadingSpinner />}>
                <About />
              </Suspense>
            } />
            <Route path="/help" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Help />
              </Suspense>
            } />
            <Route path="/policies" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Policies />
              </Suspense>
            } />
            <Route path="/apply" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Apply />
              </Suspense>
            } />
            <Route path="/socials" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Socials />
              </Suspense>
            } />
            <Route path="/discord" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Discord />
              </Suspense>
            } />
            <Route path="/patreon" element={
              <Suspense fallback={<LoadingSpinner />}>
                <Patreon />
              </Suspense>
            } />

            {/* Protected Routes */}
            <Route path="/dashboard" element={
              <PrivateRoute>
                <Suspense fallback={<LoadingSpinner />}>
                  <Dashboard />
                </Suspense>
              </PrivateRoute>
            } />
            <Route path="/live-streams" element={
              <PrivateRoute>
                <Suspense fallback={<LoadingSpinner />}>
                  <LiveStreams />
                </Suspense>
              </PrivateRoute>
            } />
            <Route path="/shop" element={
              <PrivateRoute>
                <Suspense fallback={<LoadingSpinner />}>
                  <Shop />
                </Suspense>
              </PrivateRoute>
            } />
            <Route path="/community" element={
              <PrivateRoute>
                <Suspense fallback={<LoadingSpinner />}>
                  <Community />
                </Suspense>
              </PrivateRoute>
            } />
            <Route path="/messages" element={
              <PrivateRoute>
                <Suspense fallback={<LoadingSpinner />}>
                  <Messages />
                </Suspense>
              </PrivateRoute>
            } />
            <Route path="/settings" element={
              <PrivateRoute>
                <Suspense fallback={<LoadingSpinner />}>
                  <Settings />
                </Suspense>
              </PrivateRoute>
            } />
            <Route path="/favorites" element={
              <PrivateRoute>
                <Suspense fallback={<LoadingSpinner />}>
                  <Favorites />
                </Suspense>
              </PrivateRoute>
            } />
            <Route path="/gifts" element={
              <PrivateRoute>
                <Suspense fallback={<LoadingSpinner />}>
                  <Gifts />
                </Suspense>
              </PrivateRoute>
            } />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;