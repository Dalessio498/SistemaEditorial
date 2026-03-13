import { useEffect, useState } from "react";
// Componentes visuais do MUI
import { Container, Typography, Paper, TextField } from "@mui/material";
// Componente de tabela avançada
import { DataGrid } from "@mui/x-data-grid";
function Autores() {
    // Estado que armazena os dados vindos do backend
    const [autores, setAutores] = useState([]);
    // Estado para armazenar o texto digitado na busca
    const [busca, setBusca] = useState("");
    // useEffect executa quando o componente carrega
    // Faz a requisição para o Spring Boot
    useEffect(() => {
        fetch("http://localhost:8080/api")
            .then((res) => res.json())
            .then((data) => setAutores(data));
    }, []);
    // Filtro de busca pelo nome do autor
    const autoresFiltrados = autores.filter((autor) =>
        autor.nome.toLowerCase().includes(busca.toLowerCase())
    );

    // Definição das colunas da DataGrid
    const columns = [
        { field: "ID_Autor", headerName: "ID", flex: 1 },
        { field: "nome", headerName: "Nome", flex: 2 },
        { field: "nacionalidade", headerName: "Nacionalidade", flex: 2 },
        { field: "qtdObras", headerName: "Nº Obras", flex: 2 },
    ];
    return (
        <Container>
            {/* Título da página */}
            <Typography variant="h4" sx={{ mt: 4 }}>
                Lista de Autores
            </Typography>
            {/* Campo de busca */}
            <TextField
                label="Buscar por nome"
                variant="outlined"
                fullWidth
                sx={{ my: 2 }}
                onChange={(e) => setBusca(e.target.value)}
            />
            {/* Paper cria efeito de cartão na tabela */}
            <Paper sx={{ height: 400 }}>
                <DataGrid
                    rows={autoresFiltrados} // Dados exibidos
                    columns={columns} // Colunas configuradas
                    pageSize={5} // Quantidade de linhas por página
                    rowsPerPageOptions={[5, 10]} // Opções de paginação
                    getRowId={(row) => row.ID_Autor} // Define o ID único de cada linha
                />
            </Paper>
        </Container>
    );
}
export default Autores;