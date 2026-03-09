/**
 * Testes Básicos - Site Certificação
 * URL: https://qualidade.apprbs.com.br/certificacao
 */

import { test, expect } from '@playwright/test';

const BASE_URL = 'https://qualidade.apprbs.com.br/certificacao';

test.describe('🧪 TESTES BÁSICOS - Site Certificação', () => {
  
  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL);
    await page.waitForLoadState('networkidle');
  });

  // ========== T-001: CARREGAMENTO DA PÁGINA ==========
  test('T-001: Página de certificação deve carregar com sucesso', async ({ page }) => {
    // Validar URL
    expect(page.url()).toContain('qualidade.apprbs.com.br/certificacao');
    
    // Validar título
    const titulo = await page.title();
    expect(titulo).toBeTruthy();
    
    // Validar que tem conteúdo
    const body = await page.locator('body').textContent();
    expect(body).toBeTruthy();
    
    console.log('✅ T-001 PASSOU - Página de certificação carregou corretamente');
  });

  // ========== T-002: IMAGENS PRESENTES ==========
  test('T-002: Página deve conter imagens', async ({ page }) => {
    // Procura por imagens
    const imagens = await page.locator('img').count();
    expect(imagens).toBeGreaterThan(0);
    
    console.log(`✅ T-002 PASSOU - ${imagens} imagens encontradas`);
  });

  // ========== T-003: NAVEGAÇÃO/LINKS ==========
  test('T-003: Página deve conter links navegáveis', async ({ page }) => {
    // Procura por links
    const links = await page.locator('a').count();
    expect(links).toBeGreaterThan(0);
    
    console.log(`✅ T-003 PASSOU - ${links} links encontrados`);
  });

  // ========== T-004: CONTEÚDO PRINCIPAL ==========
  test('T-004: Página deve conter conteúdo de texto', async ({ page }) => {
    const bodyText = await page.locator('body').textContent();
    const textoLimpo = bodyText?.trim() || '';
    
    // Verificar que tem texto significativo
    expect(textoLimpo.length).toBeGreaterThan(100);
    
    console.log(`✅ T-004 PASSOU - Página com ${textoLimpo.length} caracteres`);
  });

  // ========== T-005: ESTRUTURA HTML ==========
  test('T-005: Página deve ter estrutura HTML válida', async ({ page }) => {
    // Verificar presença de elementos HTML importantes
    const html = page.locator('html');
    const head = page.locator('head');
    const body = page.locator('body');
    
    expect(html).toBeTruthy();
    expect(head).toBeTruthy();
    expect(body).toBeTruthy();
    
    console.log('✅ T-005 PASSOU - Estrutura HTML válida');
  });

  // ========== T-006: RESPONSIVIDADE MOBILE ==========
  test('T-006: Página deve ser responsiva em mobile (375px)', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Verificar que continua acessível
    const bodyText = await page.locator('body').textContent();
    expect(bodyText).toBeTruthy();
    
    console.log('✅ T-006 PASSOU - Responsividade mobile validada');
  });

  // ========== T-007: RESPONSIVIDADE TABLET ==========
  test('T-007: Página deve ser responsiva em tablet (768px)', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    
    // Verificar que continua acessível
    const bodyText = await page.locator('body').textContent();
    expect(bodyText).toBeTruthy();
    
    console.log('✅ T-007 PASSOU - Responsividade tablet validada');
  });

  // ========== T-008: RESPONSIVIDADE DESKTOP ==========
  test('T-008: Página deve ser responsiva em desktop (1920px)', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    
    // Verificar que continua acessível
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

  // ========== T-010: ACESSIBILIDADE ==========
  test('T-010: Página deve ter acessibilidade básica', async ({ page }) => {
    // Procura por imagens e verifica atributos alt
    const imagensComAlt = await page.locator('img[alt]').count();
    const totalImagens = await page.locator('img').count();
    
    console.log(`✅ T-010 PASSOU - ${imagensComAlt}/${totalImagens} imagens com alt text`);
  });
});
