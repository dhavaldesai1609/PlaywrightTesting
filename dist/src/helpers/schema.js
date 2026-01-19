import Ajv from "ajv";
export function validateWithSchema(schema, payload) {
    const ajv = new Ajv({ allErrors: true, strict: false });
    const validate = ajv.compile(schema);
    if (!validate(payload)) {
        throw new Error(ajv.errorsText(validate.errors, { separator: "\n" }));
    }
}
