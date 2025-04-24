// tests/app.test.js

const request = require('supertest');
const app = require('../app');  // Import the app.js module that contains the Express app

let appBoundaryTest = `AppController boundary test`;

describe('App Controller', () => {
    describe('boundary', () => {

        // Test for the root route ("/")
        it(`${appBoundaryTest} should return a welcome message in JSON format`, async () => {
            const response = await request(app).get('/');
            expect(response.status).toBe(200);
            expect(response.body.message).toBe('Welcome to the API!');
        });

        // Test for the /users route
        it(`${appBoundaryTest} should return a list of users in JSON format`, async () => {
            const response = await request(app).get('/users');
            expect(response.status).toBe(200);
            expect(response.body.length).toBeGreaterThan(0);
            expect(response.body[0]).toHaveProperty('id');
        });

        // Test for the /products route
        it(`${appBoundaryTest} should return a list of products in JSON format`, async () => {
            const response = await request(app).get('/products');
            expect(response.status).toBe(200);
            expect(response.body.length).toBeGreaterThan(0);
            expect(response.body[0]).toHaveProperty('id');
        });

        // Test for an invalid route (404)
        it(`${appBoundaryTest} should return 404 for invalid routes`, async () => {
            const response = await request(app).get('/invalid-route');
            expect(response.status).toBe(404);
            expect(response.body.message).toBe('Not Found');
        });
    });
});
