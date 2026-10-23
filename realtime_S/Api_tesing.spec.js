import { test, expect, request } from '@playwright/test'

test('api get request', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users?page=2')

    expect(response.status()).toBe(200)

    // to find the text 
    const text = await response.text();

    expect(text).toContain('Michael')

    console.log(await response.json());

})

test('api post request', async ({ request }) => {

    const response = await request.post('https://reqres.in/api/users', {
        data: {
            name: 'vimal',
            job: 'cheaterjob'
        }
    })

    expect(response.status()).toBe(201);

    const text = await response.text();
    expect(text).toContain('vimal')

    console.log(await response.json());


})

test('api put request ', async({request}) => {

    const response = await request.put('https://reqres.in/api/users/2',{

        data: {
            name:'varun vimal ',
            job : 'tester'
        }
    })

    expect(response.status()).toBe(200)
    const text = await response.text();
    expect(text).toContain('tester')

    console.log(await response.json())
});

test('patch api request', async({request}) => {

    const response = await request.patch('https://reqres.in/api/users/2',{
        data:{
            name: 'vimal',
            job: 'tester'
        }
    })

    expect(response.status()).toBe(200)
    const text = await response.text()
    expect(text).toContain('tester')
    console.log(await response.json())


});


test.only('api testing delete', async({request}) => {

    
    const response = await request.delete('https://reqres.in/api/users/2')

    expect(response.status()).toBe(204)
    console.log(response.status())
    console.log('Status Code:', response.status());



});