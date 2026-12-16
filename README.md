<h1 align="center">🛒 Markecon | Front-end</h1>

<p align="center">
  Sistema web de gerenciamento e compras em mercados de condomínios residenciais.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-21262D?style=for-the-badge&logo=nextdotjs"/>
  <img src="https://img.shields.io/badge/React-21262D?style=for-the-badge&logo=react"/>
  <img src="https://img.shields.io/badge/JavaScript-21262D?style=for-the-badge&logo=javascript"/>
  <img src="https://img.shields.io/badge/CSS3-21262D?style=for-the-badge&logo=css&logoColor=1572B6"/>
  <img src="https://img.shields.io/badge/Figma-21262D?style=for-the-badge&logo=figma"/>
  <img src="https://img.shields.io/badge/Ano-2026-21262D?style=for-the-badge"/>
</p>

<p align="center">
  <img width="100%" alt="Interface do Markecon" src="https://github.com/user-attachments/assets/3fd8c905-b5c0-4492-ba95-5f16dc5f2691"/>
</p>

---

## 📖 Sobre o projeto

**Markecon** é uma aplicação web voltada ao gerenciamento de 
mercados localizados em condomínios residenciais, desenvolvida 
como projeto final da disciplina de Programação para Web II, 
da Universidade Federal de Uberlândia (UFU), em 2026.

A proposta surgiu a partir da inauguração de um mercado 
autônomo com funcionamento 24 horas na cidade, inspirando 
a criação de uma solução digital que aproximasse moradores 
e administradores desses estabelecimentos, porém com foco
em condomínios residenciais.

O sistema tem como objetivo facilitar a comercialização 
de produtos e a administração dos mercados, reunindo 
funcionalidades de gerenciamento e compras em uma plataforma web.

Este repositório é destinado ao **front-end da aplicação**, 
responsável pelas interfaces, interações com os usuários 
e comunicação com a API do sistema.

## 📋 Contexto acadêmico

| Informação | Descrição |
|---|---|
| Instituição | Universidade Federal de Uberlândia (UFU) |
| Curso | Sistemas de Informação |
| Disciplina | Programação para Web II |
| Ano | 2026 |
| Modalidade | Projeto acadêmico |
| Área | Desenvolvimento Web Full Stack |
| Escopo deste repositório | Front-end |

## ⚙️ Funcionalidades

A aplicação foi projetada para atender dois principais 
perfis de usuários: administradores dos mercados e moradores 
dos condomínios.

### Administradores

- Cadastro e gerenciamento de produtos.
- Consulta e organização dos produtos cadastrados.
- Visualização dos clientes.
- Acompanhamento de informações relacionadas ao mercado.
- Interface administrativa para gerenciamento de registros.

### Moradores

- Cadastro e autenticação de usuários.
- Visualização dos produtos disponíveis.
- Realização de compras pela plataforma.
- Identificação da residência para entrega dos pedidos.

### Front-end

- Construção de interfaces utilizando componentes React.
- Navegação entre diferentes páginas da aplicação.
- Formulários de cadastro e autenticação.
- Apresentação dinâmica de informações.
- Comunicação com a API do back-end.

## 🏗️ Arquitetura da aplicação

O Markecon foi estruturado com separação entre front-end, 
back-end e banco de dados, permitindo uma melhor organização 
das responsabilidades de cada camada.

O front-end é responsável pela apresentação das informações 
e pelas interações com os usuários, enquanto o back-end 
concentra as operações relacionadas ao processamento das 
requisições e à persistência dos dados.

```mermaid
flowchart TD
    A[Usuário] <-->|Interação| B[Front-end - Next.js e React]
    B <-->|Requisições HTTP| C[Back-end - Node.js e Express]
    C <--> D[Prisma ORM]
    D <--> E[(PostgreSQL)]
```

### Repositórios

| Repositório | Responsabilidade |
|---|---|
| [Markecon.Front-end](https://github.com/CAMMYKKA/Markecon.Front-end) | Interfaces, componentes e interação com os usuários |
| [Markecon.Back-end](https://github.com/CAMMYKKA/Markecon.Back-end) | API, processamento de requisições e persistência de dados |

## Tecnologias e ferramentas

### Front-end

![Next.js](https://img.shields.io/badge/Next.js-21262D?style=for-the-badge&logo=nextdotjs)
![React](https://img.shields.io/badge/React-21262D?style=for-the-badge&logo=react)
![JavaScript](https://img.shields.io/badge/JavaScript-21262D?style=for-the-badge&logo=javascript)
![CSS3](https://img.shields.io/badge/CSS3-21262D?style=for-the-badge&logo=css&logoColor=1572B6)

### Back-end e banco de dados

![Node.js](https://img.shields.io/badge/Node.js-21262D?style=for-the-badge&logo=nodedotjs)
![Express](https://img.shields.io/badge/Express-21262D?style=for-the-badge&logo=express)
![Prisma](https://img.shields.io/badge/Prisma-21262D?style=for-the-badge&logo=prisma)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-21262D?style=for-the-badge&logo=postgresql)

### Design e desenvolvimento

![Figma](https://img.shields.io/badge/Figma-21262D?style=for-the-badge&logo=figma)
![Git](https://img.shields.io/badge/Git-21262D?style=for-the-badge&logo=git)
![GitHub](https://img.shields.io/badge/GitHub-21262D?style=for-the-badge&logo=github)

| Tecnologia | Aplicação no projeto |
|---|---|
| Next.js | Estruturação da aplicação web |
| React | Construção de interfaces e componentes |
| JavaScript | Lógica e comportamento das interfaces |
| CSS | Estilização e identidade visual |
| Node.js | Ambiente de execução JavaScript |
| Express | Desenvolvimento da API |
| Prisma ORM | Comunicação com o banco de dados |
| PostgreSQL | Armazenamento e persistência de informações |
| Figma | Design e prototipação das interfaces |

## 🎨 Design e prototipação

Toda a identidade visual do Markecon foi desenvolvida 
previamente no Figma, permitindo a definição das interfaces, 
da disposição dos componentes e dos padrões visuais antes 
do início da implementação.

A proposta visual utiliza cores quentes e vibrantes, 
principalmente vermelho e laranja, buscando transmitir 
dinamismo e estabelecer uma identidade associada ao 
segmento de comércio e varejo.

O processo de prototipação também contribuiu para manter 
a consistência visual entre as diferentes telas da aplicação.

<p align="center">
  <img width="100%" alt="Protótipos das interfaces do Markecon desenvolvidos no Figma" src="https://github.com/user-attachments/assets/107d246b-9894-44ac-95ec-700080f1dad4"/>
</p>

<p align="center">
  <em>Prototipação das interfaces no Figma.</em>
</p>

## 🚀 Como executar

### Pré-requisitos

- Node.js.
- npm.
- Git.
- PostgreSQL configurado.
- Back-end do Markecon configurado.

### 1. Clonar os repositórios

```bash
git clone https://github.com/CAMMYKKA/Markecon.Front-end.git
git clone https://github.com/CAMMYKKA/Markecon.Back-end.git
```

### 2. Inicializar o back-end

Acesse a pasta da aplicação back-end que contém 
o arquivo package.json.

```bash
npm install
```

Configure o banco de dados e as variáveis de ambiente 
necessárias antes de inicializar a API.

```bash
npm run dev
```

### 3. Inicializar o front-end

Em um segundo terminal, acesse a pasta da aplicação 
front-end que contém o arquivo package.json.

```bash
npm install
npm run dev
```

### 4. Acessar a aplicação

Abra no navegador o endereço informado pelo terminal 
do front-end.

Mantenha os dois servidores em execução para garantir 
a comunicação entre a interface e a API.

## 📚 Aprendizados e evolução profissional

O desenvolvimento do Markecon representou um importante 
marco na minha trajetória acadêmica e profissional.

Diferentemente dos projetos web anteriores, este trabalho 
exigiu a utilização de frameworks, ferramentas e tecnologias 
que possibilitaram a construção de uma aplicação mais 
complexa, integrada e próxima das práticas utilizadas 
no mercado de desenvolvimento de software.

