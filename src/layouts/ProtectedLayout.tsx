// FR016 - Protected route layout
// Check the frontend authentication state before rendering nested protected
// pages. Signed-out users go to Sign-In instead of seeing protected content.

import { Navigate, Outlet, useLocation, useOutletContext } from "react-router";
import { useAuth } from "../lib/auth";

// Verwendung in App.jsx (Layout-Route ohne eigenen Pfad):
//   <Route element={<ProtectedLayout />}>
//     <Route path="events/new" element={<CreateEventPage />} />
//     <Route path="events/:id/edit" element={<EditEventPage />} />
//   </Route>
export default function ProtectedLayout() {
  const { isAuthenticated } = useAuth();
  const location = useLocation();
  // Outlet Context aus dem MainLayout (FR024) an die geschützten Seiten weiterreichen.
  const outletContext = useOutletContext();

  // useAuth() reagiert auch auf Logout (FR029): Wer sich hier abmeldet, wird
  // automatisch zur Anmeldung geschickt.
  if (!isAuthenticated) {
    const { pathname, search, hash } = location;
    return <Navigate to="/signin" replace state={{ from: { pathname, search, hash } }} />;
  }

  return <Outlet context={outletContext} />;
}
