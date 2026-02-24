#
##### Authors: Victor Berton
#
#

## Overview
### 🧪 Testes Automatizados - Cypress + Cucumber
Este projeto contém a automação de testes E2E utilizando o [Cypress](https://www.cypress.io/) com suporte a [Cucumber (BDD)](https://github.com/badeball/cypress-cucumber-preprocessor).

---
## 📋 Pré-requisitos
* npm install
* npx cypress open
* npm install ajv-formats --save-dev
* Node.js (v18+ recomendado)
* Ajv Another JSON Schema Validator

## 📦 O que cada uma faz:

* cypress ->	Framework de testes end-to-end
* @badeball/cypress-cucumber-preprocessor -> Suporte à escrita de testes em Gherkin (.feature)
* @bahmutov/cypress-esbuild-preprocessor -> Necessário para compilar os arquivos .feature com esbuild
* esbuild	-> Bundler rápido usado para transpilar os arquivos de teste

## Instale as dependências:

#### NPM 
npm install - npm install --save-dev cypress

#### Cucumber Preprocessor (para Gherkin)
npm install --save-dev @bahmutov/cypress-esbuild-preprocessor

#### Pré-processador esbuild
npm install --save-dev @bahmutov/cypress-esbuild-preprocessor

#### Esbuild
npm install --save-dev esbuild

#### Ajv Another JSON Schema Validator
npm install ajv

### Ambientes utilizados
* baseUrl - a configuração pode ser encontrada no arquivo cypress.config.js. 