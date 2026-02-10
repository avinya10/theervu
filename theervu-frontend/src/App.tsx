import { BrowserRouter, Routes, Route, Navigate, Link } from 'react-router-dom';
import { useEffect, type ReactNode } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Login } from './pages/Login';
import { StudentDashboard } from './pages/StudentDashboard';
import { StaffDashboard } from './pages/StaffDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { RaiseComplaint } from './pages/RaiseComplaint';
import { MyTickets } from './pages/MyTickets';
import { TicketDetails } from './pages/TicketDetails';
import { TicketList } from './pages/TicketList';

/* ---------- Logout Component ---------- */
function LogoutPage() {
  const { logout } = useApp();
  
  useEffect(() => {
    logout();
  }, [logout]);
  
  return <Navigate to="/login" replace />;
}

/* ---------- Protected Route ---------- */
function ProtectedRoute({
  children,
  allowedRoles,
}: {
  children: ReactNode;
  allowedRoles: string[];
}) {
  const { user } = useApp();

  // Debug logging
  console.log('ProtectedRoute check:', { user, allowedRoles, hasAccess: user && allowedRoles.includes(user.role) });

  if (!user) {
    console.log('No user, redirecting to /login');
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    console.log('User role not in allowedRoles. User role:', user.role, 'Allowed:', allowedRoles);
    return <Navigate to="/login" replace />;
  }

  return children;
}

/* ---------- Dashboard Redirect ---------- */
function getDashboardPath(role: string) {
  switch (role) {
    case 'Student':
      return '/student/dashboard';
    case 'Support Staff':
      return '/staff/tickets';
    case 'Admin':
      return '/admin/dashboard';
    default:
      return '/login';
  }
}

/* ---------- Routes ---------- */
function AppRoutes() {
  const { user } = useApp();

  return (
    <Routes>
      {/* Logout route - clears user and redirects to login */}
      <Route path="/logout" element={<LogoutPage />} />

      {/* Dev links to quickly open pages during development */}
      <Route
        path="/dev"
        element={
          <div style={{ padding: 20 }}>
            <h3>Dev Pages & Tools</h3>
            <ul>
              <li>
                <Link to="/login">Login</Link>
              </li>
              <li>
                <Link to="/student/dashboard">Student Dashboard</Link>
              </li>
              <li>
                <Link to="/staff/tickets">Support Staff Tickets</Link>
              </li>
              <li>
                <Link to="/admin/dashboard">Admin Dashboard</Link>
              </li>
            </ul>
            <p style={{ fontSize: 12, color: '#666', marginTop: '1rem' }}>
              <strong>Clear saved user:</strong>
            </p>
            <button
              onClick={() => {
                localStorage.removeItem('theervu_user');
                window.location.href = '/login';
              }}
              style={{
                padding: '0.5rem 1rem',
                background: '#ef4444',
                color: 'white',
                border: 'none',
                borderRadius: '0.25rem',
                cursor: 'pointer',
              }}
            >
              Clear & Go to Login
            </button>
            <p style={{ fontSize: 12, color: '#666' }}>
              Note: protected routes will redirect to login if not authorized.
            </p>
          </div>
        }
      />

      {/* Debug route */}
      <Route
        path="/debug"
        element={
          <div style={{ padding: 20, fontFamily: 'monospace' }}>
            <h2>Debug Info</h2>
            <p><strong>User from context:</strong> {JSON.stringify(user, null, 2)}</p>
            <p><strong>localStorage theervu_user:</strong> {localStorage.getItem('theervu_user')}</p>
            <p><strong>Current route:</strong> {window.location.pathname}</p>
            <button onClick={() => window.location.reload()}>Reload</button>
            <button onClick={() => navigate('/login')} style={{ marginLeft: '10px' }}>Go to Login</button>
          </div>
        }
      />
      {/* Login */}
      <Route
        path="/login"
        element={
          user ? (
            <Navigate to={getDashboardPath(user.role)} replace />
          ) : (
            <Login />
          )
        }
      />

      {/* Student */}
      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={['Student']}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student/raise-complaint"
        element={
          <ProtectedRoute allowedRoles={['Student']}>
            <RaiseComplaint />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student/my-tickets"
        element={
          <ProtectedRoute allowedRoles={['Student']}>
            <MyTickets />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student/ticket/:ticketId"
        element={
          <ProtectedRoute allowedRoles={['Student', 'Support Staff', 'Admin']}>
            <TicketDetails />
          </ProtectedRoute>
        }
      />

      {/* Support Staff */}
      <Route
        path="/staff/dashboard"
        element={
          <ProtectedRoute allowedRoles={['Support Staff']}>
            <StaffDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/staff/ticket/:ticketId"
        element={
          <ProtectedRoute allowedRoles={['Support Staff', 'Admin']}>
            <TicketDetails />
          </ProtectedRoute>
        }
      />

      {/* Admin */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['Admin']}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/tickets"
        element={
          <ProtectedRoute allowedRoles={['Admin']}>
            <TicketList role="Admin" />
          </ProtectedRoute>
        }
      />

      <Route
        path="/staff/tickets"
        element={
          <ProtectedRoute allowedRoles={['Support Staff']}>
            <TicketList role="Support Staff" />
          </ProtectedRoute>
        }
      />

      {/* Root */}
      <Route
        path="/"
        element={
          <Navigate
            to={user ? getDashboardPath(user.role) : '/login'}
            replace
          />
        }
      />

      {/* Fallback */}
      <Route
        path="*"
        element={
          <Navigate
            to={user ? getDashboardPath(user.role) : '/login'}
            replace
          />
        }
      />
    </Routes>
  );
}

/* ---------- App ---------- */
export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AppProvider>
  );
}
