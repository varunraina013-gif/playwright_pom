import{test , expect} from '@playwright/test'

test('The api testing', async({request}) => {

const response = await request.get('https://jsonplaceholder.typicode.com/posts/1')

expect(response.status()).toBe(200)


const store = await response.json()

console.log(store)


const response2 = await request.post('https://jsonplaceholder.typicode.com/posts',{
    data:{name:'varun', location:'bangalore', job:'automation testing', tools:'playwright'}
})
    expect(response2.status()).toBe(201);
    
    const showresponse = await response2.json()
    console.log(showresponse)
    expect(showresponse.name).toBe('varun')

    
const new_response2 = await request.patch('https://jsonplaceholder.typicode.com/posts/101',{
    data:{location:'chennai'}
})
     expect(new_response2.status()).toBe(200);
     const show2 = await new_response2.json()
     console.log(show2)


     const new_response3 =  await request.delete('https://jsonplaceholder.typicode.com/posts/101')
     expect(new_response3.status()).toBe(200)
     const cap  = await new_response3.json()
     console.log(cap)
     expect(cap).toEqual({});



});

