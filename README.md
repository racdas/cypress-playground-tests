#Cypress Playground

Projeto de automação de testes web criado com Cypress. Este repositório contém exemplos de testes automatizados para diferentes cenários em aplicações web.

#🚀 Tecnologias Utilizadas

Cypress
 – Framework de testes end-to-end moderno

JavaScript / Node.js

npm para gerenciamento de pacotes

#🧩 Funcionalidades

Configuração de projeto Cypress do zero

Comandos básicos: visit, get, contains, click, type, select, etc.

Comandos avançados: request, intercept, then

Testes automatizados cobrindo diversos cenários de aplicações web

#💻 Como Executar os Testes

Clone o repositório:

git clone https://gitlab.com/seu-usuario/cypress-playground-tests.git


Entre na pasta do projeto:

cd cypress-playground-tests


Instale as dependências:

npm install


Abra o Cypress:

npx cypress open


ou para rodar headless:

npx cypress run

#📂 Estrutura do Projeto
cypress/
├── e2e/           # Testes
├── fixtures/      # Dados de teste
├── support/       # Comandos customizados e configuração
cypress.config.js  # Configurações do Cypress
package.json       # Dependências e scripts
README.md          # Este arquivo
