import { useState } from 'react'
import {success, z } from 'zod'

function Contact() {


  const schema = z.object({
    username: z.string().min(3,"Must be 3 characters"),
    userpassword:z.string().min(6,"Must be 6 characters or numbers"),
    email:z.string().email("enter valid email"),
    number: z.string().regex(/^[0-9]{10}$/, 'Enter a valid 10-digit number')
  })
  const [submitted, setSubmitted] = useState(false)
  


  const [error, seterror] = useState({})

  function handlesubmit(event) {
    event.preventDefault();
    const formdata = Object.fromEntries(new FormData(event.currentTarget))  // another form of handlechange function
    const result=schema.safeParse(formdata);
    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors
      console.log("Feild Error" , fieldErrors)
      seterror(fieldErrors)
      console.log("Error" , error)
      setSubmitted(false)
      return;
    }
   seterror({})
   setSubmitted(true)
  }

  return (
    <div>
        <h2>welcome to contact page</h2>
        <form onSubmit={handlesubmit}>
          <input type='text'
          name='username'
          placeholder='Enter name'/>
          {error.username && <p>{error.username[0]}</p>}
          <br/>
          <input type='password'
           name='userpassword'
           placeholder='password'/>
           {error.userpassword && <p>{error.userpassword[0]}</p>}
           <br/>
           <input type='email'
           name='email'
           placeholder='enter email'/>
           {error.email && <p>{error.email[0]}</p>}
           <br/>
           <input type='number'
           name='number'
           placeholder='enter number'/>
           {error.number && <p>{error.number[0]}</p>}
           <br/>

           <button type='submit'>submit</button>
        </form>
        {submitted && <h2>Form is submitted</h2>}
    </div>
  )
}

export default Contact