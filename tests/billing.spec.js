const { test, expect } = require('@playwright/test');
const { Validator } = require('jsonschema');
const { billingSchemas } = require('../schema');
const { billingTestData } = require('../testData');

// Remove the specific endpoint path from the end of your string
const BASE_URL = 'https://41d03ecc-e85c-450b-9270-049f8d6e6691.mock.pstmn.io'; 

test.describe('Subscription Billing API Contract Automation Suite', () => {
    let validator;

    test.beforeAll(async () => {
        validator = new Validator();
    });

    test('TC001 - Happy Path - Execute successful subscription creation and validate schema structure', async ({ request }) => {
        const response = await request.post(`${BASE_URL}/api/v2/subscriptions/billing`, {
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            data: billingTestData.happyPathPayload
        });
        expect(response.status()).toBe(201);
        const responseBody = await response.json();
        const schemaValidation = validator.validate(responseBody, billingSchemas.happyPathResponse);
        expect(schemaValidation.valid).toBe(true);
        expect(responseBody.customer_id).toBe(billingTestData.happyPathPayload.customer_id);
    });

    test('TC002 - Edge Case - Reject request when plan_items array is empty', async ({ request }) => {
        const response = await request.post(`${BASE_URL}/api/v2/subscriptions/billing`, {
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'x-mock-response-name': '02_EdgeCase_EmptyPlanItems' },
            data: billingTestData.emptyPlanPayload
        });
        expect(response.status()).toBe(400);
        const responseBody = await response.json();
        const schemaValidation = validator.validate(responseBody, billingSchemas.errorResponse);
        expect(schemaValidation.valid).toBe(true);
        expect(responseBody.error).toBe('plan_items cannot be empty');
    });

    test('TC003 - Validation - Reject request when email is missing inside billing_details', async ({ request }) => {
        const response = await request.post(`${BASE_URL}/api/v2/subscriptions/billing`, {
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'x-mock-response-name': '03_Validation_MissingEmail' },
            data: billingTestData.missingEmailPayload
        });
        expect(response.status()).toBe(400);
        const responseBody = await response.json();
        const schemaValidation = validator.validate(responseBody, billingSchemas.errorResponse);
        expect(schemaValidation.valid).toBe(true);
        expect(responseBody.error).toBe('email is required in billing_details');
    });

    test('TC004 - Negative - Reject invalid data type for tax_exempt field', async ({ request }) => {
        const response = await request.post(`${BASE_URL}/api/v2/subscriptions/billing`, {
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'x-mock-response-name': '04_Negative_InvalidDataType' },
            data: billingTestData.invalidDataTypePayload
        });
        expect(response.status()).toBe(400);
        const responseBody = await response.json();
        const schemaValidation = validator.validate(responseBody, billingSchemas.errorResponse);
        expect(schemaValidation.valid).toBe(true);
        expect(responseBody.error).toBe('tax_exempt must be a boolean');
    });

    test('TC005 - Edge Case - Reject duplicate plan_id entries inside array', async ({ request }) => {
        const response = await request.post(`${BASE_URL}/api/v2/subscriptions/billing`, {
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'x-mock-response-name': '05_EdgeCase_DuplicatePlanId' },
            data: billingTestData.duplicatePlanPayload
        });
        expect(response.status()).toBe(400);
        const responseBody = await response.json();
        const schemaValidation = validator.validate(responseBody, billingSchemas.errorResponse);
        expect(schemaValidation.valid).toBe(true);
        expect(responseBody.error).toBe('plan_id must be unique in plan_items array');
    });

    test('TC006 - Edge Case - Reject non-positive or negative quantities', async ({ request }) => {
        const response = await request.post(`${BASE_URL}/api/v2/subscriptions/billing`, {
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'x-mock-response-name': '06_EdgeCase_NegativeQuantity' },
            data: billingTestData.negativeQuantityPayload
        });
        expect(response.status()).toBe(400);
        const responseBody = await response.json();
        const schemaValidation = validator.validate(responseBody, billingSchemas.errorResponse);
        expect(schemaValidation.valid).toBe(true);
        expect(responseBody.error).toBe('quantity must be a positive integer');
    });

    test('TC007 - Validation - Reject request when country_code is missing inside billing_details', async ({ request }) => {
        const response = await request.post(`${BASE_URL}/api/v2/subscriptions/billing`, {
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json', 'x-mock-response-name': '07_Validation_MissingCountryCode' },
            data: billingTestData.missingCountryCodePayload
        });
        expect(response.status()).toBe(400);
        const responseBody = await response.json();
        const schemaValidation = validator.validate(responseBody, billingSchemas.errorResponse);
        expect(schemaValidation.valid).toBe(true);
        expect(responseBody.error).toBe('country_code is required in billing_details');
    });
});
