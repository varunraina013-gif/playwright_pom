import{test, expect} from'@playwright/test'

test('api and authentication' , async({request}) => {

    const create  = await request.post('https://reqres.in/api/login',{
        data:{
            email : 'eve.holt@reqres.in',
            password : 'cityslicka'

        }
    })
    expect(create.status()).toBe(200);
    const show = await create.json();
    console.log(show)
        
    const token = show.token;

  console.log('Token is:', token);

  const users = await request.get(
  'https://reqres.in/api/users/2',
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

const userData = await users.json();

console.log(userData);

     
})