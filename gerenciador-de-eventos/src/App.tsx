import { useEffect } from "react";
import AppRoutes from "./routes";
import { GlobalStyle } from "./utils/globalStyle";
import ensureVlibras from "./utils/vlibras";

function App() {
  useEffect(() => {
    ensureVlibras(); 
  }, []);

  return (
    <>
      <GlobalStyle />
      <AppRoutes />
    </>
  );
}

export default App;