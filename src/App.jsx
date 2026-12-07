// This file is yours to type. The markers name requirements so the brief,
// issues, agent and source file all use the same words.

// FR007 - Declarative React Router setup
// Define the complete route tree in Declarative Mode. Connect the main and
// protected layouts, page components, route parameters and nested outlets.

// FR028 - Show a Not Found page
// Add a fallback route for unknown app URLs. Missing event IDs must reach the
// same clear Not Found experience rather than leaving an empty or broken page.
import { BrowserRouter, Routes, Route } from "react-router";
import MainLayout from "./layouts/MainLayout.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import HomePage from "./pages/HomePage.jsx"

export default function App() {
      return (
    <BrowserRouter>
          <Routes>
            <Route path="/" element={<MainLayout />}>
  <Route index element={<HomePage />}  />
  <Route path="events/:id" element={<h1>Event-Details</h1>} />
</Route>
<Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
