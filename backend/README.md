# Oli Entregas — Backend

API REST do sistema de gerenciamento e otimização de entregas do Oli.

## Tecnologias

- [Java 11](https://www.oracle.com/java/technologies/javase/jdk11-archive-downloads.html)
- [Spring Boot 2.7.18](https://spring.io/projects/spring-boot)
- [Spring Security](https://spring.io/projects/spring-security) com JWT
- [Spring Data JPA](https://spring.io/projects/spring-data-jpa) + Hibernate
- [PostgreSQL 15](https://www.postgresql.org/)
- [Lombok](https://projectlombok.org/)
- [Springdoc OpenAPI (Swagger)](https://springdoc.org/)
- [Docker](https://www.docker.com/) (para o banco de dados)

## Pré-requisitos

- [Java 11](https://www.oracle.com/java/technologies/javase/jdk11-archive-downloads.html) ou superior
- [Maven 3.6+](https://maven.apache.org/) (ou use o wrapper `./mvnw` incluído no projeto)
- [Docker](https://www.docker.com/) e Docker Compose (para subir o banco de dados)

## Instalação e execução

### 1. Suba o banco de dados com Docker

Na raiz do projeto (onde está o `docker-compose.yml`):

```bash
docker-compose up -d
```

Isso inicia um container PostgreSQL 15 com as configurações:

| Parâmetro | Valor |
|-----------|-------|
| Host | `localhost` |
| Porta | `5432` |
| Banco | `olientregas` |
| Usuário | `oli` |
| Senha | `oli123` |

### 2. Execute o backend

```bash
# Acesse a pasta do backend
cd backend

# Com o wrapper Maven (não precisa ter Maven instalado)
./mvnw spring-boot:run

# Ou, se preferir gerar o JAR e executar
./mvnw clean package -DskipTests
java -jar target/backend-0.0.1-SNAPSHOT.jar
```

A API estará disponível em **http://localhost:8080**.

## Documentação da API (Swagger)

Com o servidor rodando, acesse:

```
http://localhost:8080/swagger-ui.html
```

## Endpoints principais

### Autenticação

| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/auth/login` | Login (retorna JWT em cookie) |
| `POST` | `/auth/logout` | Logout (invalida o cookie) |
| `POST` | `/usuarios/registrar` | Cadastro de novo usuário |

### Pedidos

| Método | Rota | Descrição |
|--------|------|-----------|
| `POST` | `/pedidos` | Criar pedido |
| `PUT` | `/pedidos/{id}` | Editar pedido |
| `DELETE` | `/pedidos/{id}` | Remover pedido |
| `GET` | `/pedidos?data=YYYY-MM-DD` | Listar pedidos por dia |
| `GET` | `/pedidos/rotas?data=YYYY-MM-DD` | Pedidos do dia ordenados por prioridade |
| `GET` | `/pedidos/agenda` | Agenda dos próximos 5 dias |
| `PATCH` | `/pedidos/{id}/entregar` | Marcar pedido como entregue |
| `PATCH` | `/pedidos/dia/{data}/entregar` | Marcar todos os pedidos do dia como entregues |
| `GET` | `/pedidos/{id}/valor-final` | Consultar valor final calculado (com descontos) |
| `GET` | `/pedidos/total-dia?data=YYYY-MM-DD` | Total de valor dos pedidos do dia |

## Regras de negócio

- **Capacidade:** máximo de 6 pedidos por dia. Pedidos excedentes são realocados automaticamente para o próximo dia útil disponível.
- **Dias de entrega:** somente de segunda a sexta-feira.
- **Pedidos não perecíveis:** prazo de 3 dias a partir do cadastro. Após o prazo, perdem **20% do valor por dia de atraso**.
- **Pedidos perecíveis:** prazo de 2 dias a partir do cadastro. Após o prazo, perdem **40% do valor por dia de atraso**.
- **Prioridade de entrega:** perecíveis são agendados antes dos não perecíveis; dentro do mesmo tipo, prioriza-se o prazo mais próximo.

## Configuração

As configurações da aplicação ficam em `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/olientregas
spring.datasource.username=oli
spring.datasource.password=oli123

jwt.secret=olientregas-secret-key-2024-muito-segura
jwt.expiration=86400000   # 24 horas em milissegundos

cors.allowed-origins=http://localhost:5173
```

## Testes

```bash
./mvnw test
```

Os testes cobrem a lógica de cálculo de descontos, agendamento automático, ordenação por prioridade e marcação de entregas.
