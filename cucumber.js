
export default { default: { requireModule:['ts-node/register'], require:['tests/bdd/steps/**/*.ts','tests/bdd/support/hooks.ts','tests/bdd/support/world.ts'], publishQuiet:true, format:['@cucumber/pretty-formatter','json:reports/cucumber.json'], parallel:2, worldParameters:{ baseURL: process.env.BASE_URL || 'https://playwright.dev' }, timeout:60000 } };
