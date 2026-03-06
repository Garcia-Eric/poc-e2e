# Testes E2E - SauceDemo

Testes de login para o site [saucedemo.com](https://www.saucedemo.com) usando 4 frameworks E2E diferentes.

## Frameworks Incluídos

- **Puppeteer** v23.9.0
- **Playwright** v1.48.0
- **Selenium WebDriver** v4.27.0
- **Cypress** v13.15.0

## Instalação

```bash
npm install
npm run install:browsers
```

## Executar Testes

### Testes Individuais

```bash
npm run test:selenium
npm run test:playwright
npm run test:cypress
npm run test:puppeteer
```

### Benchmark - Comparar Todos os Frameworks

```bash
npm run benchmark
```

Este comando executa todos os testes sequencialmente e exibe:
- Tempo de execução de cada framework
- Ranking dos frameworks por velocidade
- Framework mais rápido

## Credenciais de Teste

- **Usuário:** standard_user
- **Senha:** secret_sauce

## Estrutura do Projeto

```
├── frameworks/
│   ├── puppeteer/
│   │   └── login.test.js
│   ├── playwright/
│   │   ├── playwright.config.js
│   │   └── login.test.js
│   ├── selenium/
│   │   └── login.test.js
│   └── cypress/
│       ├── cypress.config.js
│       └── login.cy.js
├── package.json
└── benchmark.js
```
