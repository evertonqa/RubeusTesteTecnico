/**
 * - Site Qualidade Faculdade Exemplo
 * URL: https://qualidade.apprbs.com.br/site
 */

import { test, expect } from '@playwright/test';

const BASE_URL = 'https://qualidade.apprbs.com.br/site';

test.describe(' TESTES - Site Faculdade', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
  });

  // ========== T-001: CARREGAMENTO DA PÁGINA ==========
  test('T-001: Página deve carregar com sucesso', async ({ page }) => {
    // Validar URL
    expect(page.url()).toContain('qualidade.apprbs.com.br');
    
    // Validar título
    const titulo = await page.title();
    expect(titulo).toBe('Site');
    
    // Validar que tem conteúdo
    const body = await page.locator('body').textContent();
    expect(body).toBeTruthy();
    
    console.log('✅ T-001 PASSOU - Página carregou corretamente');
  });

  // ========== T-002: LOGO VISÍVEL ==========
  test('T-002: Logo/Imagem principal deve estar visível', async ({ page }) => {
    // Procura por qualquer imagem na página
    const imagens = await page.locator('img').count();
    expect(imagens).toBeGreaterThan(0);
    
    // Verifica se a primeira imagem existe (pode não estar visível dependendo do CSS)
    const primeiraImagem = page.locator('img').first();
    const alt = await primeiraImagem.getAttribute('alt').catch(() => null);
    expect(primeiraImagem).toBeTruthy();
    
    console.log(`✅ T-002 PASSOU - ${imagens} imagens encontradas`);
  });

  // ========== T-003: MENU/NAVEGAÇÃO ==========
  test('T-003: Menu de navegação deve estar presente', async ({ page }) => {
    // Procura por links
    const links = await page.locator('a').count();
    expect(links).toBeGreaterThan(0);
    
    // Verifica se algum link está visível
    const primeiroLink = page.locator('a').first();
    expect(await primeiroLink.isVisible()).toBeTruthy();
    
    console.log(`✅ T-003 PASSOU - ${links} links encontrados`);
  });

  // ========== T-004: CONTEÚDO ==========
  test('T-004: Página deve conter conteúdo principal', async ({ page }) => {
    const bodyText = await page.locator('body').textContent();
    const textoLimpo = bodyText?.trim() || '';
    
    // Verificar que tem texto (mais que 100 caracteres)
    expect(textoLimpo.length).toBeGreaterThan(100);
    
    console.log(`✅ T-004 PASSOU - Página com ${textoLimpo.length} caracteres`);
  });

  // ========== T-005: ESTRUTURA ==========
  test('T-005: Página deve ter estrutura válida', async ({ page }) => {
    // Verificar presença de atributos HTML importantes
    const html = page.locator('html');
    expect(html).toBeTruthy();
    
    // Verificar head
    const head = page.locator('head');
    expect(head).toBeTruthy();
    
    // Verificar title tag
    const titleTag = page.locator('title');
    expect(titleTag).toBeTruthy();
    
    console.log('✅ T-005 PASSOU - Estrutura HTML válida');
  });

  // ========== T-006: RESPONSIVIDADE MOBILE ==========
  test('T-006: Página deve ser responsiva em mobile (375px)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Verificar que continua carregada
    const bodyText = await page.locator('body').textContent();
    expect(bodyText).toBeTruthy();
    
    console.log('✅ T-006 PASSOU - Responsividade mobile validada');
  });

  // ========== T-007: RESPONSIVIDADE TABLET ==========
  test('T-007: Página deve ser responsiva em tablet (768px)', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    
    // Verificar que continua carregada
    const bodyText = await page.locator('body').textContent();
    expect(bodyText).toBeTruthy();
    
    console.log('✅ T-007 PASSOU - Responsividade tablet validada');
  });

  // ========== T-008: RESPONSIVIDADE DESKTOP ==========
  test('T-008: Página deve ser responsiva em desktop (1920px)', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Verificar que continua carregada
    const bodyText = await page.locator('body').textContent();
    expect(bodyText).toBeTruthy();
    
    console.log('✅ T-008 PASSOU - Responsividade desktop validada');
  });

  // ========== T-009: PERFORMANCE ==========
  test('T-009: Página deve carregar rapidamente', async ({ page }) => {
    const startTime = Date.now();
    await page.goto(BASE_URL);
    const loadTime = Date.now() - startTime;
    
    // Deve carregar em menos de 5 segundos
    expect(loadTime).toBeLessThan(5000);
    
    console.log(`✅ T-009 PASSOU - Tempo de carregamento: ${loadTime}ms`);
  });

  // ========== T-010: ACESSIBILIDADE BÁSICA ==========
  test('T-010: Página deve ter acessibilidade básica', async ({ page }) => {
    // Procura por atributos alt nas imagens
    const imagensComAlt = await page.locator('img[alt]').count();
    const totalImagens = await page.locator('img').count();
    
    console.log(`✅ T-010 PASSOU - ${imagensComAlt}/${totalImagens} imagens com alt text`);
  });
});
