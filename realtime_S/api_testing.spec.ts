import { test, expect } from '@playwright/test'


test('api testing ', async ({ request }) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    expect(response.status()).toBe(200);

    const body = await response.json();

    console.log(body);

})

test('api testing', async ({ request }) => {

    const getting1 = await request.get('https://jsonplaceholder.typicode.com/posts/1')

    expect(getting1.status()).toBe(200);

    const text = await getting1.json();
    console.log(text);

    const getting2 = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {

            name: 'gapgemini',
            role: 'tester'
        }
    })
    expect(getting2.status()).toBe(201);
    const text2 = await getting2.json()
    console.log(text2)
    expect(text2.role).toBe('tester');

    const getting3 = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: {
            name: 'vimal',
            location: 'bangalore',
            job: 'senior automation engineer'
        }
    })

    expect(getting3.status()).toBe(201)

    const letters = await getting3.json()
    console.log(letters)
    expect(letters.job).toBe('senior automation engineer')

})

test('api testings', async ({ request }) => {

    const object = await request.get('https://jsonplaceholder.typicode.com/posts/1');

    expect(object.status()).toBe(200)

    const justprint = await object.json();

    console.log(justprint)

    const object_creation = await request.post('https://jsonplaceholder.typicode.com/posts', {
        data: { name: 'rani', location: 'bangalore', job: 'homemade' }
    })
    expect(object_creation.status()).toBe(201)
    const show_objc = await object_creation.json();
    console.log(show_objc)
    expect(show_objc.name).toBe('rani')
    expect(show_objc.id).toBe(101)


    const newcreation = await request.post('https://jsonplaceholder.typicode.com/posts',{
        data:{name:'prema',location:'hosur',job:'housemade',}
    })
    expect(newcreation.status()).toBe(201)
    const varibale = await newcreation.json()
    console.log(varibale)
    expect(varibale.name).toBe('prema')

    console.log(show_objc)
    console.log(varibale)
});

test.only('all get api request', async({request})=>{


    const totalget = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    expect(totalget.status()).toBe(200)
    const wow = await totalget.json();
    console.log(wow)


    const deletereq = await request.delete('https://jsonplaceholder.typicode.com/posts/1')
     expect(deletereq.status()).toBe(200)
     const wow2 = await deletereq.json();
     console.log(wow)
})




