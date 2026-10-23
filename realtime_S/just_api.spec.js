import {test, expect} from '@playwright/test'

test ('just practise api', async({request}) => {

    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1')
    expect(response.status()).toBe(200)
    const response2 = await response.json();
    console.log(response2)

    const create_response = await request.post('https://jsonplaceholder.typicode.com/posts',{
        data: {title:'learnt api testing', name:'kuwampoo',role:'kannada poet'}
    });
    
    expect(create_response.status()).toBe(201)
    const create_response2 = await create_response.json()
    console.log(create_response2)
    expect(create_response2.name).toBe('kuwampoo')

    const response3 = await request.put('https://jsonplaceholder.typicode.com/posts/1',{
        data:{userId: 1,id: 1,title: 'learnt API request testing',body: 'playwright api learning'}
    })
    expect(response3.status()).toBe(200)
    const put_response3 = await response3.json()
    console.log(put_response3)
    expect (put_response3.title).toBe('learnt API request testing') 

    const response4 =await request.patch('https://jsonplaceholder.typicode.com/posts/1',{
        data:{body: 'playwright API learning'}
    })
    expect(response4.status()).toBe(200)
    const patch_response = await response4.json()
    console.log(patch_response)
    expect(patch_response.body).toBe('playwright API learning')

    const response5 = await request.delete('https://jsonplaceholder.typicode.com/posts/1')
    expect(response5.status()).toBe(200)
    const delete_response = await response5.json()
    console.log(delete_response)
    expect(delete_response).toEqual({})

} )