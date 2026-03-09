# 🧪 Testes Automatizados - Site Qualidade Faculdade

Projeto de automação de testes com **Playwright** para validação dos sites de Faculdade e Certificação.

## 📋 Testes Criados

### 1️⃣ **basic.spec.js** - Site Faculdade
**URL:** `https://qualidade.apprbs.com.br/site`

10 testes básicos validando funcionalidade e responsividade:

| Teste | Descrição |
|-------|-----------|
| T-001 | Página deve carregar com sucesso |
| T-002 | Logo/Imagem principal deve estar visível |
| T-003 | Menu de navegação deve estar presente |
| T-004 | Página deve conter conteúdo principal |
| T-005 | Página deve ter estrutura HTML válida |
| T-006 | Responsividade mobile (375px) |
| T-007 | Responsividade tablet (768px) |
| T-008 | Responsividade desktop (1920px) |
| T-009 | Página deve carregar rapidamente (<5s) |
| T-010 | Acessibilidade básica (alt text em imagens) |

### 2️⃣ **certificacao.spec.js** - Site Certificação
**URL:** `https://qualidade.apprbs.com.br/certificacao`

10 testes básicos com mesma estrutura do site faculdade.

### 3️⃣ **CertificacaoTeste2.js** - Testes na Pasta
**Localização:** `tests/CertificacaoExemplo1/CertificacaoTeste2.spec.js`

Testes específicos executados em estrutura de subpasta.

---

## 🚀 Como Executar

### Rodar todos os testes:
```bash
npx playwright test
```

### Rodar apenas o site faculdade:
```bash
npx playwright test tests/basic.spec.js
```

### Rodar apenas o site certificação:
```bash
npx playwright test tests/certificacao.spec.js
```

### Rodar testes da pasta CertificacaoExemplo1:
```bash
npx playwright test tests/CertificacaoExemplo1/
```

### Rodar um teste específico:
```bash
npx playwright test -g "T-001"
```

### Modo debug:
```bash
npx playwright test --debug
```

### Ver relatório HTML:
```bash
npx playwright show-report
```

---

## 📊 Validações em Cada Teste

Cada teste valida:

✅ **Carregamento**
- URL correta
- Título da página
- Conteúdo renderizado

✅ **Estrutura**
- Imagens presentes
- Links navegáveis
- HTML válido

✅ **Responsividade**
- Mobile (375px)
- Tablet (768px)
- Desktop (1920px)

✅ **Performance**
- Tempo de carregamento < 5 segundos

✅ **Acessibilidade**
- Imagens com atributo alt

---

## 📁 Estrutura do Projeto

```
rubeusTeste/
├── README.md (este arquivo)
├── package.json
├── playwright.config.js
│
└── tests/
    ├── basic.spec.js ............................ Testes Site Faculdade
    ├── certificacao.spec.js ..................... Testes Site Certificação
    │
    ├── CertificacaoExemplo1/
    │   └── CertificacaoTeste2.spec.js ......... Testes Certificação (Subpasta)
    │
    ├── certificaçao/ ............................ (Pasta legada)
    │   └── RubeusTeste1.js
    │
    ├── faculdadeExemplo1/ ....................... (Pasta legada)
    │
    └── playwright-report/ ....................... Relatórios HTML
```

---

## 🔧 Configuração

**Playwright Config:** `playwright.config.js`
- Browser padrão: Chromium, Firefox, WebKit
- Timeout: 30 segundos por teste
- Reporter: HTML

---

## 📈 Resultados Esperados

```
✅ T-001 PASSOU - Página carregou corretamente
✅ T-002 PASSOU - 33 imagens encontradas (faculdade)
✅ T-003 PASSOU - 31 links encontrados
✅ T-004 PASSOU - Página com 45775 caracteres
✅ T-005 PASSOU - Estrutura HTML válida
✅ T-006 PASSOU - Responsividade mobile validada
✅ T-007 PASSOU - Responsividade tablet validada
✅ T-008 PASSOU - Responsividade desktop validada
✅ T-009 PASSOU - Tempo de carregamento: 261-423ms
✅ T-010 PASSOU - 1/18+ imagens com alt text
```

**Total:** 30 testes (3 suites x 10 testes)

---

## 📚 Tecnologias

- **Framework:** Playwright
- **Linguagem:** JavaScript (ES6+)
- **Node.js:** 16+
- **Browser:** Chromium, Firefox, WebKit

---

## 📝 Exemplo de Teste

```javascript
test('T-001: Página deve carregar com sucesso', async ({ page }) => {
  // GIVEN: Navegar para a página
  await page.goto('https://qualidade.apprbs.com.br/site');
  
  // WHEN: Validar carregamento
  expect(page.url()).toContain('qualidade.apprbs.com.br');
  
  // THEN: Confirmar que página está funcional
  const body = await page.locator('body').textContent();
  expect(body).toBeTruthy();
});
```

---

## ✨ Padrão Seguido

- **GIVEN-WHEN-THEN:** Estrutura BDD
- **Page Locators:** Seletores Playwright
- **Assertions:** Expect (Jest-style)
- **Console Logs:** Feedback visual dos testes

---

**Data de criação:** 28 de fevereiro de 2026
**Versão:** 1.0.0