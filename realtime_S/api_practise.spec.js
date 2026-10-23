import{test, expect, request} from '@playwright/test'

test('api practise' , async({request}) => {

    const apple = await request.get('https://reqres.in/api/users')
    expect(apple.status()).toBe(200)
    const variable = await apple.json();
    console.log(variable)
    console.log(apple.headers())
    expect(apple.headers()['transfer-encoding']).toContain('chunked')

})

test('query parameter', async({request}) => {
    const apple1 = await request.get('https://reqres.in/api/users',{
        params:{
            page:5
        }
    })
    expect(apple1.status()).toBe(200)
    const label = await apple1.json()
    console.log(label)

})

test('path_parameter', async({request}) => {

    const apple2 =  await request.get('https://reqres.in/api/users/5')
    expect(apple2.status()).toBe(200)
    const wow = await apple2.json()
    console.log(wow)
    expect(wow.data.email).toBe('charles.morris@reqres.in')
    console.log('output is comming')
    
})



