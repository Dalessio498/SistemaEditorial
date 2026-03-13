import { useState } from "react";
import Autores from "./Autores";
import Menu from "./Menu";
import Login from "./Login";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline"; // Reseta o CSS padrão do navegador
import '@fontsource/poppins/300.css';
import '@fontsource/poppins/400.css';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/700.css';

const meuTemaPersonalizado = createTheme({
  palette: {
    mode: "dark", // Experimente trocar para "light"
    primary: {
      main: "#ff5722", // Laranja (Cor principal dos botões, inputs, etc)
    },
    secondary: {
      main: "#f47703", // Azul claro (Cor secundária)
    },
    background: {
      default: "#121212", // Cor do fundo da tela
      paper: "#1e1e1e", // Cor de fundo dos cartões (como aquele seu <Paper>)
    },
  },
  typography: {
   fontFamily: '"Poppins", "Roboto", "Arial", sans-serif',
  },
});

function App() {
  // Estado que controla se o usuário está logado
  const [isAutenticado, setIsLogado] = useState(false);
  // Se NÃO estiver logado → mostra a tela de login
  if (!isAutenticado) {
    return <ThemeProvider theme={meuTemaPersonalizado}><Login onLogin={() => setIsLogado(true)} /></ThemeProvider>;
  }
  // Se estiver logado → mostra o sistema
  return (
    <ThemeProvider theme={meuTemaPersonalizado}>
      {/* O CssBaseline garante que a cor de fundo (background.default) seja aplicada no body inteiro */}
      <CssBaseline />
    <>
      {/* Menu superior com botão de logout */}
      <Menu onLogout={() => setIsLogado(false)} />
      {/* Conteúdo principal */}
      <Autores/>
  
    </>
    </ThemeProvider>
  );
}
export default App;