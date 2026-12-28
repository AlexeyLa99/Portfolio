import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { createServer } from 'vite';

const server = await createServer({ server: { host: '127.0.0.1' } });
const expectedRepositories = {
    Portfolio: 'Portfolio',
    'Concurrent Web Crawler': 'web-crawler-java',
    'London Smart Meters': 'london-smart-meters',
    'Heart Disease Screening': 'heart-disease-screening-ml',
    'Cat and Mouse': 'oop1_project--Cat-and-Mouse-game-SFML-',
    'Wildlife AI Monitor': 'Wildlife-AI-Monitor-React',
};
let browser;

try {
    await server.listen();
    browser = await chromium.launch({ channel: 'chrome' });
    for (const width of [1280, 320]) {
        console.log(`Testing at ${width}px`);
        const page = await browser.newPage({ viewport: { width, height: 800 } });
        await page.goto(server.resolvedUrls.local[0]);
        const projectsLink = page.getByRole('link', { name: 'Projects', exact: true });
        await projectsLink.click();
        await page.waitForURL('**/#projects-title', { timeout: 5000 });

        // The heading can already be visible before the smooth scroll starts.
        await page.waitForFunction(() => {
            const heading = document.querySelector('h2#projects-title');
            if (!heading) return false;

            const margin = parseFloat(getComputedStyle(heading).scrollMarginTop);
            return Math.abs(heading.getBoundingClientRect().top - margin) <= 1;
        }, undefined, { timeout: 5000 });
        console.log('Projects navigation passed');

        const track = page.getByRole('group', { name: 'Project cards' });
        const cards = track.getByRole('article');
        assert.equal(await cards.count(), Object.keys(expectedRepositories).length);
        for (const [title, repository] of Object.entries(expectedRepositories)) {
            const card = cards.filter({ has: page.getByRole('heading', { name: title, exact: true }) });
            const link = card.getByRole('link', { name: `View ${title} on GitHub`, exact: true });
            assert.equal(await link.getAttribute('href', { timeout: 5000 }),
                `https://github.com/AlexeyLa99/${repository}`, title);
        }
        console.log('Project links passed');
        const previous = page.getByRole('button', { name: 'Previous project' });
        const next = page.getByRole('button', { name: 'Next project' });
        const firstLeft = await track.evaluate(list => list.children[0].getBoundingClientRect().left);

        await next.click();
        await page.waitForFunction(left => {
            const second = document.querySelector('#projects-track').children[1];
            return Math.abs(second.getBoundingClientRect().left - left) <= 1;
        }, firstLeft, { timeout: 5000 });

        await previous.click();
        await page.waitForFunction(() => {
            const list = document.querySelector('#projects-track');
            return list.scrollLeft <= 1 && document.querySelector('[aria-label="Previous project"]').disabled;
        }, undefined, { timeout: 5000 });
        console.log('Project carousel passed');

        const copyEmail = page.getByRole('button', { name: 'Copy email' });
        const status = page.getByRole('status');
        await page.evaluate(() => {
            navigator.clipboard.writeText = async text => {
                window.copiedText = text;
            };
        });
        await copyEmail.click();
        await status.getByText('Email copied.', { exact: true }).waitFor({ timeout: 5000 });
        assert.equal(await page.evaluate(() => window.copiedText), 'Alexey.La19735@gmail.com');

        await page.evaluate(() => {
            navigator.clipboard.writeText = async () => {
                throw new DOMException('Clipboard access denied', 'NotAllowedError');
            };
        });
        await copyEmail.click();
        await status.getByText('Select the email address to copy it manually.', { exact: true })
            .waitFor({ timeout: 5000 });
        console.log('Email copy feedback passed');

        await page.goto(server.resolvedUrls.local[0]);
        await projectsLink.waitFor({ state: 'visible' });
        await page.keyboard.press('Tab');
        const skipLink = page.getByRole('link', { name: 'Skip to main content' });
        assert.ok(await skipLink.evaluate(link => link.matches(':focus-visible')));
        await page.keyboard.press('Enter');
        assert.equal(await page.evaluate(() => document.activeElement.id), 'main-content');
        await page.keyboard.press('Tab');
        assert.ok(await page.getByRole('link', { name: 'View projects' }).evaluate(link => link.matches(':focus-visible')));

        await page.goto(server.resolvedUrls.local[0]);
        await projectsLink.waitFor({ state: 'visible' });
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        assert.ok(await projectsLink.evaluate(link => link.matches(':focus-visible')));
        await page.keyboard.press('Enter');
        await page.waitForURL('**/#projects-title', { timeout: 5000 });
        await page.keyboard.press('Tab');
        assert.ok(await next.evaluate(button => button.matches(':focus-visible')));
        await page.keyboard.press('Tab');
        assert.ok(await track.evaluate(list => list.matches(':focus-visible')));

        await page.keyboard.press('End');
        await page.waitForFunction(() => {
            const list = document.querySelector('#projects-track');
            return list.scrollWidth - list.clientWidth - list.scrollLeft <= 1;
        }, undefined, { timeout: 5000 });
        await page.keyboard.press('Home');
        await page.waitForFunction(() => document.querySelector('#projects-track').scrollLeft <= 1,
            undefined, { timeout: 5000 });
        console.log('Keyboard navigation passed');

        for (const [index, target] of ['about', 'skills', 'contact'].entries()) {
            await page.goto(server.resolvedUrls.local[0]);
            await projectsLink.waitFor({ state: 'visible' });
            for (let step = 0; step < index + 4; step++) {
                await page.keyboard.press('Tab');
            }
            assert.equal(await page.evaluate(() => document.activeElement.hash), '#' + target);
            await page.keyboard.press('Enter');
            await page.waitForURL('**/#' + target, { timeout: 5000 });
            await page.locator('#' + target).waitFor({ state: 'visible' });
        }
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        assert.ok(await copyEmail.evaluate(button => button.matches(':focus-visible')));
        await page.evaluate(() => {
            navigator.clipboard.writeText = async text => {
                window.copiedText = text;
            };
        });
        await page.keyboard.press('Space');
        await status.getByText('Email copied.', { exact: true }).waitFor({ timeout: 5000 });
        assert.equal(await page.evaluate(() => window.copiedText), 'Alexey.La19735@gmail.com');
        console.log('Menu and keyboard email copy passed');
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        const statement = page.locator('.accessibility-statement');
        assert.ok(await statement.locator('summary').evaluate(summary => summary.matches(':focus-visible')));
        await page.keyboard.press('Enter');
        await page.keyboard.press('Tab');
        assert.ok(await statement.locator('a').evaluate(link => link.matches(':focus-visible')));
        assert.equal(await statement.locator('a').getAttribute('href'), 'mailto:Alexey.La19735@gmail.com');
        console.log('Accessibility statement passed');
        await page.close();
    }
} finally {
    await browser?.close();
    await server.close();
}
