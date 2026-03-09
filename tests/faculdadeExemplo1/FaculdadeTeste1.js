
import { test, expect } from '@playwright/test';

const BASE_URL = 'https://qualidade.apprbs.com.br/site';

test.describe('QA - Testes Automatizados Site Faculdade Exemplo', () => {
  
  test.beforeEach(async ({ page }) => {
    // Navega para a página principal antes de cada teste
    await page.goto(BASE_URL);
    // Aguarda o carregamento da página
    await page.waitForLoadState('networkidle');
  });

  // ========== TESTES DE CARREGAMENTO ==========
  test('TC-001: Validar carregamento da página principal', async ({ page }) => {
    // Validar URL
    expect(page.url()).toContain('qualidade.apprbs.com.br/site');
    
    // Validar título da página
    expect(await page.title()).toBe('Site');
    
    // Validar que a página não está em branco
    const body = await page.locator('body').textContent();
    expect(body).toBeTruthy();
  });

  test('TC-002: Validar presença do logo da faculdade', async ({ page }) => {
    // Validar que o logo existe na página
    const logo = page.locator('img[alt*="FACULDADE"]');
    await expect(logo).toBeVisible();
  });

  // ========== TESTES DE NAVEGAÇÃO ==========
  test('TC-003: Validar menu de navegação principal', async ({ page }) => {
    // Validar presença dos itens do menu
    const menuItems = [
      'NOSSOS DIFERENCIAIS',
      'EVENTOS',
      'DEPOIMENTOS',
      'FALAR COM CONSULTOR'
    ];

    for (const item of menuItems) {
      const element = page.getByText(item);
      await expect(element).toBeVisible();
    }
  });

  test('TC-004: Validar links de rede social', async ({ page }) => {
    // Validar presença de redes sociais
    const socialLinks = page.locator('a svg').first();
    await expect(socialLinks).toBeVisible();
  });

  // ========== TESTES DE CTA (CALL TO ACTION) ==========
  test('TC-005: Validar visibilidade do botão INSCREVA-SE', async ({ page }) => {
    // Localizar e validar o botão principal de inscrição
    const inscrevaBtn = page.locator('button:has-text("INSCREVA-SE"), a:has-text("INSCREVA-SE")')
      .first();
    await expect(inscrevaBtn).toBeVisible();
  });

  test('TC-006: Validar texto de matriculas abertas', async ({ page }) => {
    // Validar mensagem principal do banner
    const matriculasText = page.getByText('Matriculas abertas');
    await expect(matriculasText).toBeVisible();
  });

  test('TC-007: Validar título GRADUAÇÃO no banner', async ({ page }) => {
    // Validar heading principal
    const graduacaoText = page.getByText('GRADUAÇÃO');
    await expect(graduacaoText).toBeVisible();
  });

  // ========== TESTES DE CONTATO ==========
  test('TC-008: Validar link de Atendimento', async ({ page }) => {
    // Validar presença do link de atendimento
    const atendimentoLink = page.getByText('Atendimento');
    await expect(atendimentoLink).toBeVisible();
  });

  test('TC-009: Validar link WhatsApp', async ({ page }) => {
    // Validar presença do link WhatsApp
    const whatsappLink = page.getByText('WhatsApp');
    await expect(whatsappLink).toBeVisible();
  });

  // ========== TESTES DE NAVEGAÇÃO SECUNDÁRIA ==========
  test('TC-010: Validar presença do link INSTITUCIONAL', async ({ page }) => {
    // Validar link institucional no topo
    const institucionalLink = page.getByText('INSTITUCIONAL');
    await expect(institucionalLink).toBeVisible();
  });

  test('TC-011: Validar presença do link BIBLIOTECA', async ({ page }) => {
    // Validar link biblioteca no topo
    const bibliotecaLink = page.getByText('BIBLIOTECA');
    await expect(bibliotecaLink).toBeVisible();
  });

  // ========== TESTES DE CONTEÚDO ==========
  test('TC-012: Validar presença da seção "CONHEÇA NOSSOS DIFERENCIAIS"', async ({ page }) => {
    // Localizar e validar a seção de diferenciais
    const diferenciais = page.getByText('CONHEÇA NOSSOS DIFERENCIAIS');
    await expect(diferenciais).toBeVisible({ timeout: 5000 });
  });

  // ========== TESTES DE RESPONSIVIDADE ==========
  test('TC-013: Validar carregamento em viewport mobile', async ({ page }) => {
    // Configurar viewport móvel
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Recarregar página com novo viewport
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    
    // Validar que elementos principais continuam visíveis
    const titulo = page.getByText('GRADUAÇÃO');
    await expect(titulo).toBeVisible();
  });

  test('TC-014: Validar carregamento em viewport tablet', async ({ page }) => {
    // Configurar viewport tablet
    await page.setViewportSize({ width: 768, height: 1024 });
    
    // Recarregar página com novo viewport
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    
    // Validar que elementos principais continuam visíveis
    const menuNavegacao = page.getByText('NOSSOS DIFERENCIAIS');
    await expect(menuNavegacao).toBeVisible();
  });

  // ========== TESTES DE PERFORMANCE ==========
  test('TC-015: Validar tempo de carregamento da página', async ({ page }) => {
    // Registrar tempo de navegação
    const startTime = Date.now();
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
    const endTime = Date.now();
    
    const loadTime = endTime - startTime;
    
    // Validar que a página carrega em menos de 5 segundos
    expect(loadTime).toBeLessThan(5000);
    console.log(`Tempo de carregamento: ${loadTime}ms`);
  });

  // ========== TESTES DE ACESSIBILIDADE BÁSICA ==========
  test('TC-016: Validar presença de elementos de navegação acessíveis', async ({ page }) => {
    // Validar que a página tem conteúdo navegável
    const links = await page.locator('a').count();
    expect(links).toBeGreaterThan(0);
    
    const buttons = await page.locator('button').count();
    // Validar que existem botões ou elementos clicáveis
    expect(links + buttons).toBeGreaterThan(0);
  });

  // ========== TESTES DE ESTRUTURA HTML ==========
  test('TC-017: Validar estrutura básica de headers', async ({ page }) => {
    // Validar presença de tags de heading
    const h1Exists = await page.locator('h1').count();
    const h2Exists = await page.locator('h2').count();
    
    // Deve ter pelo menos um header
    expect(h1Exists + h2Exists).toBeGreaterThan(0);
  });

  test('TC-018: Validar que não há erros de console críticos', async ({ page }) => {
    const errors = [];
    
    page.on('console', msg => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    // Aguardar um tempo para capturar erros
    await page.waitForTimeout(2000);
    
    // Validar que não há erros críticos (pode haver warnings)
    const criticalErrors = errors.filter(e => !e.includes('warning'));
    expect(criticalErrors.length).toBeLessThanOrEqual(0);
  });

});
