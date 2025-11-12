import { BrowserRouter } from "react-router-dom";
import "./App.css";
import { MainRouter } from "./routes/MainRouter";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { useDataStore } from "./store/useDataStore";
import { useEffect } from "react";

function App() {
  const fetchAllData = useDataStore((s) => s.fetchAllData);

  useEffect(() => {
    fetchAllData();
  }, []);

  return (
    <GoogleOAuthProvider clientId="712560907557-e5vc63u65no5c35h592lekcu9n48tris.apps.googleusercontent.com">
      <BrowserRouter>
        <MainRouter />
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
}

export default App;
