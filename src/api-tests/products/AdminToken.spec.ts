import {test,expect} from '@playwright/test'
import {Config} from "../../../Config";



test('AdminToken.spec.ts @AdminToken',{tag:'@RegisterTestTC01'}, async ({request}) => {

    // Token

    const tokenResponse = await request.post(`${Config.baseURL}/api/token`, {
        headers: {
            'Accept': 'application/json',
            'x-api-key': Config.apiKey,
            'Content-Type': 'application/json'
        },
        data: {
            'email': Config.adminEmail,
            'password': Config.adminPassword
        }
    })

    expect(tokenResponse.status()).toBe(200)





});



























