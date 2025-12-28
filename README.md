RGAs: 202426610046 e 202426610002

# Trabalho: Servico de Relatorios - InversifyJS (DIP/IoC) e Testes Unitarios

Este projeto implementa um servico HTTP em Node.js e TypeScript utilizando InversifyJS para praticar Inversao de Dependencia (DIP) e Inversao de Controle (IoC). Nesta etapa, foram adicionados testes unitarios para garantir que as regras de negocio estao desacopladas da infraestrutura.

## Tecnologias Utilizadas
- Node.js e TypeScript
- InversifyJS (Container IoC)
- Express (Adapter HTTP)
- Winston (Logger)
- Nodemailer (Mailer)
- FakerJS (Gerador de dados)
- Vitest (Framework de Testes)

## Estrutura do Projeto
- src/domain: Contem as interfaces (Logger, Mailer, ReportService) e erros de dominio.
- src/infra: Contem as implementacoes concretas (Winston e Nodemailer).
- src/http: Contem o ReportController (Adapter para o Express).
- src/di: Contem a configuracao do container Inversify e definicao dos tipos.
- src/**/*.spec.ts: Arquivos de testes unitarios.

## Requisitos de Ambiente
Crie um arquivo .env na raiz do projeto:
- APP_ENV: dev ou prod
- APP_PORT: Porta do servidor
- SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS: Configuracoes de e-mail.

## Instrucoes de Execucao

1. Instalar dependencias:
npm install

2. Rodar em modo de desenvolvimento:
npm run dev

3. Executar testes unitarios:
npm test

## Comportamento por Ambiente

Modo dev:
- Logger: Saida no console com cores.
- Mailer: Utiliza conta Ethereal Email (gera link de visualizacao no terminal).

Modo prod:
- Logger: Salva logs no arquivo app.log.
- Mailer: Utiliza o servidor SMTP real.

## Testes Realizados
- ReportService: Validacao de limites do relatorio (n entre 1 e 10) e verificacao de chamadas de envio sem usar e-mail real.
- ReportController: Verificacao de retorno de Status Codes (200, 400 e 500) baseados em respostas de mocks do servico.

## Rota de Uso
GET /relatorio/:n?email=destino@email.com
O parametro n define a quantidade de registros (minimo 1, maximo 10).