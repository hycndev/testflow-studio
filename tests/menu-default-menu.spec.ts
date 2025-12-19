import { test, expect } from '@playwright/test';

test.describe('메인 페이지 네비게이션', () => {
  test('메인 페이지 로드 및 기본 요소 검증', async ({ page }) => {
    // 1. 메인 페이지로 이동
    await page.goto('https://reactflow.dev/ui', { waitUntil: 'domcontentloaded' });

    // 2. 페이지 URL 확인
    await expect(page).toHaveURL('https://reactflow.dev/ui');

    // 3. 페이지 제목 확인
    await expect(page).toHaveTitle(/React Flow UI/i);

    // 4. 헤더 영역 확인 - 로고가 표시되는지 검증
    const logo = page.locator('header a[href="/"]').first();
    await expect(logo).toBeVisible();

    // 5. 네비게이션 메뉴 확인 - 주요 링크들이 표시되는지 검증
    const navigation = page.locator('header nav');
    await expect(navigation).toBeVisible();

    // 6. 메인 콘텐츠 영역 확인
    const mainContent = page.locator('main, article, [role="main"]').first();
    await expect(mainContent).toBeVisible();

    // 7. 푸터 영역 확인
    const footer = page.locator('footer');
    await expect(footer).toBeVisible();
  });

  test('메인 페이지에서 주요 링크 접근 가능 여부 확인', async ({ page }) => {
    // 1. 메인 페이지로 이동
    await page.goto('https://reactflow.dev/ui', { waitUntil: 'domcontentloaded' });

    // 2. 페이지 로드 완료 대기
    await page.waitForLoadState('networkidle');

    // 3. 로고 링크 확인 (홈으로 이동)
    const homeLink = page.locator('header a[href="/"]').first();
    await expect(homeLink).toBeVisible();
    await expect(homeLink).toHaveAttribute('href', '/');

    // 4. 네비게이션 영역에서 주요 링크들 확인
    const navLinks = page.locator('header nav a');
    const linkCount = await navLinks.count();
    
    // 최소한 하나 이상의 네비게이션 링크가 있어야 함
    expect(linkCount).toBeGreaterThan(0);

    // 5. 각 링크가 유효한 href 속성을 가지고 있는지 확인
    for (let i = 0; i < Math.min(linkCount, 5); i++) {
      const link = navLinks.nth(i);
      const href = await link.getAttribute('href');
      expect(href).toBeTruthy();
    }
  });

  test('메인 페이지 반응형 레이아웃 확인', async ({ page }) => {
    // 1. 데스크톱 뷰포트로 메인 페이지 이동
    await page.setViewportSize({ width: 1920, height: 1080 });
    await page.goto('https://reactflow.dev/ui', { waitUntil: 'domcontentloaded' });

    // 2. 헤더가 표시되는지 확인
    const header = page.locator('header');
    await expect(header).toBeVisible();

    // 3. 모바일 뷰포트로 변경
    await page.setViewportSize({ width: 375, height: 667 });
    await page.waitForTimeout(500); // 레이아웃 전환 대기

    // 4. 모바일에서도 헤더가 표시되는지 확인
    await expect(header).toBeVisible();

    // 5. 메인 콘텐츠가 여전히 접근 가능한지 확인
    const mainContent = page.locator('main, article, [role="main"]').first();
    await expect(mainContent).toBeVisible();
  });

  test('페이지 스크롤 동작 확인', async ({ page }) => {
    // 1. 메인 페이지로 이동
    await page.goto('https://reactflow.dev/ui', { waitUntil: 'domcontentloaded' });

    // 2. 페이지 로드 완료 대기
    await page.waitForLoadState('networkidle');

    // 3. 초기 스크롤 위치 확인
    const initialScrollY = await page.evaluate(() => window.scrollY);
    expect(initialScrollY).toBe(0);

    // 4. 페이지 하단으로 스크롤
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);

    // 5. 스크롤 위치가 변경되었는지 확인
    const scrolledY = await page.evaluate(() => window.scrollY);
    expect(scrolledY).toBeGreaterThan(0);

    // 6. 페이지 상단으로 다시 스크롤
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);

    // 7. 스크롤이 상단으로 돌아왔는지 확인
    const finalScrollY = await page.evaluate(() => window.scrollY);
    expect(finalScrollY).toBe(0);
  });
});
