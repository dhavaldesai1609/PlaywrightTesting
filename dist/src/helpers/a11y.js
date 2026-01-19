import AxeBuilder from "@axe-core/playwright";
export async function runA11y(page) { return new AxeBuilder({ page }).analyze(); }
