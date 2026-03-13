# 📚 Sistema de Gerenciamento de Autores

Um sistema *Full-Stack* desenvolvido para gerenciar o cadastro e a listagem de autores, focado em uma interface de usuário moderna e em uma API robusta. 

Este projeto foi construído dividindo as responsabilidades entre um Front-end dinâmico com **React e Material-UI**, e um Back-end estruturado com **Java e Spring Boot**, comunicando-se com um banco de dados **MySQL**.

---

## 🚀 Tecnologias Utilizadas

### Front-end
* **React:** Biblioteca JavaScript para construção da interface de usuário.
* **Material-UI (MUI):** Biblioteca de componentes visuais para um design moderno e responsivo.
* **MUI X-DataGrid:** Tabela avançada com suporte a paginação nativa.
* **MUI Icons:** Ícones padronizados da Google.
* **Fontsource (Poppins):** Tipografia customizada para melhorar a identidade visual.

### Back-end
* **Java:** Linguagem principal do servidor.
* **Spring Boot:** Framework para criação rápida da API REST.
* **Spring Web:** Para mapeamento de rotas e criação dos *Controllers* (`@RestController`, `@RequestMapping`, `@CrossOrigin`).
* **Spring Data JPA / Hibernate:** Para mapeamento objeto-relacional (ORM) e comunicação facilitada com o banco de dados.
* **MySQL:** Banco de dados relacional.

---

## ✨ Funcionalidades (Atuais)
- [x] **API RESTful:** Rota `GET /api` configurada no Spring Boot retornando dados em JSON.
- [x] **Listagem de Autores:** Tabela de dados (DataGrid) renderizando ID, Nome, Nacionalidade e Quantidade de Obras.
- [x] **Busca em Tempo Real:** Filtro de busca no React para encontrar autores pelo nome instantaneamente.
- [x] **Paginação:** Configuração nativa no Front-end limitando a exibição por página (5 ou 10 itens).
- [x] **Tema Customizado:** Aplicação de `ThemeProvider` do MUI gerenciando cores globais e tipografia.
- [x] **Tela de Login UI:** Interface de entrada utilizando `TextField` com ícones (`InputAdornment`).

---

## 🎨 Configuração do Front-end (Passo a Passo MUI)

Se você está clonando este projeto do zero, a interface visual depende de algumas bibliotecas específicas do ecossistema Material-UI. 

### 1. Instalação das Bibliotecas Base
Para que os componentes, tabelas, ícones e fontes funcionem corretamente, rode o seguinte comando no terminal (dentro da pasta do Front-end):

```bash
npm install @mui/material @emotion/react @emotion/styled @mui/x-data-grid @mui/icons-material @fontsource/poppins
