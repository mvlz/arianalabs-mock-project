import "./App.css";
import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/Home";
import LoginPage from "./pages/Login";
import { AuthProvider } from "./features/auth/AuthProvider";
import SignUp from "./pages/Signup";
import { QueryProvider } from "./providers/QueryProvider";
import RequireAuth from "./components/RequireAuth";

function App() {
  return (
    <QueryProvider>
      <AuthProvider>
        <Routes>
          <Route
            path="/"
            element={
              <RequireAuth>
                <HomePage />
              </RequireAuth>
            }
          />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </AuthProvider>
    </QueryProvider>
  );
}

export default App;
