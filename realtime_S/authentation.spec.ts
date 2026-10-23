import { test, expect } from '@playwright/test';

test('Authentication and API Chaining', async ({ request }) => {

  // STEP 1 - LOGIN

  const loginResponse = await request.post(
    'https://reqres.in/api/login',
    {
      data: {
        email: 'eve.holt@reqres.in',
        password: 'cityslicka'
      }
    }
  );

  expect(loginResponse.status()).toBe(200);

  const loginBody = await loginResponse.json();

  // STEP 2 - GRAB TOKEN

  const token = loginBody.token;

  console.log('Token is:', token);

//   // STEP 3 - USE TOKEN IN NEXT API

  const userResponse = await request.get(
    'https://reqres.in/api/users/2',
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  expect(userResponse.status()).toBe(200);

  const userBody = await userResponse.json();

  console.log(userBody);

});