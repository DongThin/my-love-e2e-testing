export class SalaryCalculatorPage {
    /**
     * @param {import('@playwright/test').Page} page
     */
    
    constructor(page) {
        this.page = page;

        // Locators
        this.incomeInput = page.locator('#income');
        this.grossToNetButton = page.getByRole('button', { name: 'Gross sang Net' })
        // this.netToGrossButton = 'button:text("Net sang Gross")';
        this.grossResult = page.locator('#gross');
        this.insuranceResult = page.locator('#insurance');
        this.taxResult = page.locator('#tax');
        this.netResult = page.locator('#net');
    }

    // Actions
    async navigate() {
        await this.page.goto('/');
    }
    /**
     * @param {number} amount 
     */
    async enterIncome(amount) {
        await this.incomeInput.fill(amount.toString());
    }

    async clickGrossToNetButton() {
        await this.page.click(this.grossToNetButton);
    }

    async clickNetToGrossButton() {
        await this.page.click(this.netToGrossButton);
    }

    // Getters
    async getGrossAmount() {
        return await this.page.textContent(this.grossResult);
    }

    async getInsuranceAmount() {
        return await this.page.textContent(this.insuranceResult);
    }

    async getTaxAmount() {
        return await this.page.textContent(this.taxResult);
    }

    async getNetAmount() {
        return await this.page.textContent(this.netResult);
    }

    // Common patterns
    async calculateGrossToNet(grossAmount) {
        await this.enterIncome(grossAmount);
        await this.clickGrossToNetButton();
    }

    async calculateNetToGross(netAmount) {
        await this.enterIncome(netAmount);
        await this.clickNetToGrossButton();
    }
}