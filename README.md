# Prova Bimestral - Sistema de Locadora

<p align="center">
  <img src="https://img.shields.io/badge/NestJS-11.x-E0234E?style=for-the-badge&logo=nestjs&logoColor=white" alt="NestJS">
  <img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">
  <img src="https://img.shields.io/badge/TypeORM-0.3.x-FF6A00?style=for-the-badge&logo=typeorm&logoColor=white" alt="TypeORM">
  <img src="https://img.shields.io/badge/MySQL-8.x-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL">
  <img src="https://img.shields.io/badge/Jest-30.x-C21325?style=for-the-badge&logo=jest&logoColor=white" alt="Jest">
  <img src="https://img.shields.io/badge/Node.js-22.x-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js">
  <img src="https://img.shields.io/badge/Class%20Validator-0.15.x-764ABC?style=for-the-badge" alt="class-validator">
  <img src="https://img.shields.io/badge/Class%20Transformer-0.5.x-5C2D91?style=for-the-badge" alt="class-transformer">
  <img src="https://img.shields.io/badge/ESLint-9.x-4B32C3?style=for-the-badge&logo=eslint&logoColor=white" alt="ESLint">
  <img src="https://img.shields.io/badge/Prettier-3.x-F7B93E?style=for-the-badge&logo=prettier&logoColor=black" alt="Prettier">
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge" alt="MIT License">
</p>

## Visao geral

Este projeto foi desenvolvido como prova bimestral da disciplina de Programacao Avancada. A aplicacao foi estruturada em NestJS com TypeORM e MySQL para simular uma locadora de filmes com relacionamento entre tabelas, validacao de dados e operacoes completas de CRUD.

O objetivo principal foi montar uma API organizada, com separacao por modulos, persistencia relacional e regras basicas de integridade entre os cadastros.

## O que foi implementado

- Cadastro de estilos de filmes.
- Cadastro de filmes vinculados a um estilo.
- Cadastro de clientes.
- Cadastro de locacoes vinculadas a um filme e a um cliente.
- CRUD completo para todas as entidades.
- Validacao de entrada com class-validator.
- Conversao automatica de payload com ValidationPipe.
- Integracao com banco MySQL via TypeORM.
- Relacionamentos entre as tabelas com chaves primarias e estrangeiras.
- Regras para impedir exclusao de registros que possuem dependencias.

## Estrutura das tabelas

### estilos

- estilo: chave primaria tinyint not null
- nome: char(15) not null

### filmes

- filme: chave primaria integer not null
- estilo: chave estrangeira tinyint not null
- nome: char(30) not null
- ano: char(4) not null
- duracao: char(3) not null
- foto: char(45) not null
- sinopse: long varchar
- video: char(45)

### clientes

- cliente: chave primaria numeric(18) not null
- nome: char(30) not null
- endereco: char(40)
- fone: char(15) not null

### locacoes

- locacao: chave primaria double not null
- filme: chave estrangeira
- cliente: chave estrangeira numeric(18)
- emissao: timestamp not null
- devolucao: timestamp
- valor: decimal(10,2)

## Relacionamento entre tabelas

![Diagrama de Relacionamento](img/relacionamento%20das%20tabelas.png)

## Endpoints da API

### Estilos

- `POST /estilos`
- `GET /estilos`
- `GET /estilos/:id`
- `PATCH /estilos/:id`
- `DELETE /estilos/:id`

### Filmes

- `POST /filmes`
- `GET /filmes`
- `GET /filmes/:id`
- `PATCH /filmes/:id`
- `DELETE /filmes/:id`

### Clientes

- `POST /clientes`
- `GET /clientes`
- `GET /clientes/:id`
- `PATCH /clientes/:id`
- `DELETE /clientes/:id`

### Locações

- `POST /locacoes`
- `GET /locacoes`
- `GET /locacoes/:id`
- `PATCH /locacoes/:id`
- `DELETE /locacoes/:id`

## Como executar

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar variaveis de ambiente

Crie um arquivo `.env` com as credenciais do MySQL:

```env
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=locadora
PORT=3000
```

### 3. Subir a aplicacao

```bash
npm run start:dev
```

### 4. Executar testes

```bash
npm run test
```

### 5. Gerar build

```bash
npm run build
```

## Observacoes tecnicas

- O projeto usa `synchronize: true`, entao o TypeORM cria ou atualiza as tabelas automaticamente durante o desenvolvimento.
- O `ValidationPipe` esta ativo globalmente para validar os DTOs de entrada.
- Os relacionamentos foram modelados para evitar exclusoes indevidas quando existem registros dependentes.
- Os testes unitarios foram ajustados para refletir os repositories injetados pelos modulos.

## Resultado academico

Esta prova demonstra a aplicacao pratica de:

- arquitetura modular com NestJS;
- mapeamento relacional com TypeORM;
- validacao de dados de entrada;
- integracao com banco de dados MySQL;
- CRUD completo em API REST;
- relacionamento entre entidades com integridade referencial.

## Licenca

Este projeto esta licenciado sob a [MIT License](LICENSE).
