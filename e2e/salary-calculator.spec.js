import { test, expect } from '@playwright/test';
import { testData } from '../src/utils/testdata.js';
import { SalaryCalculatorPage } from './pages/SalaryCalculatorPage.js';

const { beforeEach, describe } = test;

describe('Salary Calculator - Gross to Net', function () {
    /**
     * @type {import('./pages/SalaryCalculatorPage.js').SalaryCalculatorPage}
     */
    let salaryPage = null;

    beforeEach(async function ({ page }) {
        salaryPage = new SalaryCalculatorPage(page);
        await salaryPage.navigate();

    });

    test('Display homepage title correctly', async function ({ page }) {
        await expect(page.locator('h1')).toHaveText("Hi there, I'm Thin!");
    });

    for (const c of testData.salaries) {
        test(`Net salary is calculated correctly for gross = ${c.gross.toLocaleString('vi-VN')} (${c.desc})`, async function ({ page }) {
            await salaryPage.enterIncome(c.gross);
            await salaryPage.clickGrossToNetButton();

            await expect(salaryPage.grossResult).toHaveText(c.expected.gross);
            await expect(salaryPage.insuranceResult).toHaveText(c.expected.insurances);
            await expect(salaryPage.taxResult).toHaveText(c.expected.taxes);
            await expect(salaryPage.netResult).toHaveText(c.expected.netSalary);
        });
    }
})