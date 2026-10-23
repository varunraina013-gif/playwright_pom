import { test, expect, request } from '@playwright/test'

test('header part', async ({ request }) => {

    const header = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    console.log(header.headers())
    expect(header.headers()['content-type']).toContain('charset=utf-8')
    expect(header.headers()['cache-control']).toContain('max-age=43200')
    console.log('everything is visable and please dont get confused')
})

test('header', async ({ request }) => {

    const info = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    console.log(info.headers())
    expect(info.headers()['access-control-allow-credentials']).toContain('true')
    console.log('alright')

})

test('3rd time practise', async ({ request }) => {

    const logi1 = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    console.log(logi1.headers())
    expect(logi1.headers()['x-powered-by']).toContain('Express')
    console.log('i am able to win')
})

test('path parameter', async ({ request }) => {

    const rani = await request.get('https://jsonplaceholder.typicode.com/posts/3')
    const name = await rani.json()
    console.log(name)
    console.log(rani.headers())

    const habi = await request.get('https://jsonplaceholder.typicode.com/posts/3')
    expect(habi.status()).toBe(200)
    const habi2 = await habi.json();
    console.log(habi2);
    expect(habi2.id).toBe(3);
    console.log('worked')
})


test('query parameter', async ({ request }) => {

    const response = await request.get('https://reqres.in/api/users',
        {
            params: {
                page: 2
            }
        }
    );

    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log(body);

    expect(body.page).toBe(2);

});




test('just practise' , async({request}) => {

    const god = await request.get('https://reqres.in/api/users')

    expect(god.status()).toBe(200)

    console.log(god.headers())

    expect(god.headers()['transfer-encoding']).toContain('chunked')
    console.log('passed')
})


test('practise path parameter', async({request}) => {

    const help = await request.get('https://reqres.in/api/users/2')
    expect(help.status()).toBe(200)
    console.log(help.headers())
    const info = await help.json();

    console.log(info);

    expect(info.data.email).toBe('janet.weaver@reqres.in');
    console.log('yes')

})

test('practise query parameter', async({request}) =>{

    const api  =  await request.get('https://reqres.in/api/users',{
        params:{
            pages:2
        }
    })
    expect(api.status()).toBe(200)
    const body = await api.json();
    console.log(body)
   
})

test('testing api', async({request}) => {

    const laptop = await request.get('https://reqres.in/api/users')

    expect(laptop.status()).toBe(200)
    const resp = await laptop.json();
    console.log(resp)
    
    expect(laptop.headers()['content-type']).toContain('application/json')
    console.log('all good')
   
} )

