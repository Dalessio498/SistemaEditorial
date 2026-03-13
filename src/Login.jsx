import { useState } from "react";

// Importa os componentes do MUI

import {
    Container, // Centraliza divs
    TextField, // Campo de entrada de texto
    Button, // Botao padrão
    Typography, // Texto com padrão de tipografia
    Paper,  // Estilização de cards 
    Box, // Divs
    InputAdornment 
} from '@mui/material';

import EmailIcon from '@mui/icons-material/Email';
import LockIcon from '@mui/icons-material/Lock';

function Login({ onLogin }) {

    // Criação de constantes para armazenamento de infos

    const [usuario, setUsuario] = useState("");
    const [senha, setSenha] = useState("");
    const [erro, setErro] = useState("");

    // Função q faz a api com o backend

    const autenticar = (() => {
        fetch('http://localhost:8080/api/login', {
            method: 'POST',
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                usuario: usuario,
                senha: senha
            })
        })
            .then(res => res.json())

            .then(data => {
                if (data === true) {
                    onLogin();
                }
                else {
                    setErro("⚠️ Usuario ou senha invalidos!");
                }
            });
    })

    return (
        // Container

        <Container maxWidth="sm" >
            {/* Criação de card com sombra */}

            <Paper elevation={3} sx={{ padding: 4, marginTop: 10 }}>
                {/* Typografia */}
                <Typography variant="h5" gutterBottom>
                    Tela de Acesso
                </Typography>

                <Box display="flex" flexDirection="column" gap={2}>
                    <TextField
                        label="Usuario"
                        variant="outlined"
                        fullWidth
                        onChange={(e) => setUsuario(e.target.value)}

                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <EmailIcon />
                                </InputAdornment>
                            ),
                        }}
                    />

                    <TextField
                        label="Senha"
                        type="password"
                        variant="outlined"
                        fullWidth
                        onChange={(e) => setSenha(e.target.value)}

                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <LockIcon />
                                </InputAdornment>
                            ),
                        }}
                    />

                    <Button variant="contained" onClick={autenticar}>
                        Entrar
                    </Button>

                    <Typography color="error">
                        {erro}
                    </Typography>
                </Box>
            </Paper>
        </Container>
    )
};

export default Login;
