# API de Folha de Pagamento

API responsável pelo gerenciamento e processamento das informações relacionadas à folha de pagamento dos funcionários.

O projeto faz parte de uma arquitetura baseada em microsserviços e utiliza integração entre APIs para obter informações necessárias ao cálculo e à geração da folha.

## Tecnologias utilizadas

* Node.js
* Express.js
* Sequelize
* MySQL
* Axios
* CORS
* dotenv
* Nodemon

## Funcionalidades

* Gerenciamento das informações da folha de pagamento
* Integração com outros microsserviços
* Consulta de dados de funcionários
* Consulta de benefícios
* Persistência das informações no banco de dados
* Organização das regras relacionadas à folha de pagamento

## Pré-requisitos

Antes de iniciar o projeto, instale:

* Node.js
* MySQL
* npm

## Instalação

Clone o repositório:

```bash
git clone <URL_DO_REPOSITORIO>
```

Acesse a pasta:

```bash
cd api-folha
```

Instale as dependências:

```bash
npm install
```

## Configuração do banco de dados

Crie o banco de dados:

```sql
CREATE DATABASE folha;
```

Configure o arquivo `.env` com os dados do MySQL.

Exemplo:

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=folha
DB_USER=root
DB_PASSWORD=sua_senha
```

## Executando o projeto

Para iniciar o servidor em modo de desenvolvimento:

```bash
npm run dev
```

Para iniciar normalmente:

```bash
npm start
```

## Integração entre serviços

A API utiliza requisições HTTP para se comunicar com os demais microsserviços do sistema, como:

* API de Funcionários
* API de Benefícios

Essa comunicação permite reunir os dados necessários para o processamento da folha de pagamento.

