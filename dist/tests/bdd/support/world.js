import { setWorldConstructor, World } from '@cucumber/cucumber';
class CustomWorld extends World {
    constructor(options) { super(options); this.baseURL = options.parameters.baseURL; }
}
setWorldConstructor(CustomWorld);
