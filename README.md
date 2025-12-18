# API de Agendamento de Serviços

API REST desenvolvida em **Node.js** para gerenciamento de agendamentos de serviços (barbearia, clínica, assistência técnica, etc).

O projeto permite cadastro de usuários, criação de serviços e agendamento de horários com controle de conflitos.

---

## 🛠 Tecnologias Utilizadas

* Node.js
* JavaScript
* Express
* MongoDB + Mongoose
* JWT (jsonwebtoken)
* bcrypt
* dotenv

---

## 📁 Estrutura do Projeto

```
src/
 ├── config/
 │    ├── db.js
 │    └── jwt.js
 │
 ├── models/
 │    ├── User.js
 │    ├── Service.js
 │    └── Appointment.js
 │
 ├── routes/
 │    ├── auth.routes.js
 │    ├── service.routes.js
 │    └── appointment.routes.js
 │
 ├── middleware/
 │    └── authMiddleware.js
 │
 ├── app.js
 └── server.js
```

---

## ⚙️ Configuração do Ambiente

### 1️⃣ Clonar o projeto

```bash
git clone <url-do-repositorio>
cd agendamento-api
```

### 2️⃣ Instalar dependências

```bash
npm install
```

### 3️⃣ Configurar variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/agendamento
JWT_SECRET=secreta123
```

---

## ▶️ Executar o projeto

### Ambiente de desenvolvimento

```bash
npm run dev
```

A API estará disponível em:

```
http://localhost:3000
```

---

## 🔐 Autenticação

A autenticação é feita via **JWT**.

Após o login, envie o token no header das requisições protegidas:

```
Authorization: Bearer SEU_TOKEN_AQUI
```

---

## 📌 Endpoints

### 🧑 Usuários

#### Registrar usuário

**POST** `/auth/register`

```json
{
  "name": "João",
  "email": "joao@email.com",
  "password": "123456"
}
```

---

#### Login

**POST** `/auth/login`

```json
{
  "email": "joao@email.com",
  "password": "123456"
}
```

Resposta:

```json
{
  "token": "jwt_token_aqui"
}
```

---

### 🛠 Serviços

#### Criar serviço (protegido)

**POST** `/services`

```json
{
  "name": "Corte de cabelo",
  "duration": 30
}
```

---

#### Listar serviços

**GET** `/services`

---

### 📅 Agendamentos

#### Criar agendamento (protegido)

**POST** `/appointments`

```json
{
  "serviceId": "ID_DO_SERVICO",
  "date": "2025-01-10T14:00:00"
}
```

⚠️ A API bloqueia agendamentos em horários conflitantes com base na duração do serviço.

---

#### Listar agendamentos (protegido)

**GET** `/appointments`

---

## 📌 Regras de Negócio

* Um serviço possui duração em minutos
* Agendamentos não podem sobrepor horários do mesmo serviço
* Apenas usuários autenticados podem criar serviços e agendamentos

---

## 🚀 Observações Finais

* Projeto desenvolvido com foco em simplicidade e clareza
* Estrutura pronta para expansão futura
* Ideal para MVPs e projetos de pequeno/médio porte

---

## 📄 Licença

Projeto de uso livre para fins de estudo ou comercial.
