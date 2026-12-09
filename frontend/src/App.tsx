import Home from "./pages/Home";
import Login from "./pages/Login";
import { useAuth } from "./components/hooks/useAuth";

function App() {
    const { isLoading, isAuthenticated } = useAuth();

    if (isLoading) {
        return <div>Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Login />;
    }

    return <Home />;
}

export default App;