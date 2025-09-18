import React, { useEffect, useState } from 'react'


const Registration = ({regRef}) => {

    const [name, setName] = useState('')
    const [validName, setValidName] = useState(false)
    const [phoneNo, setPhoneNo] = useState('')
    const [validPhoneNo, setValidPhoneNo] = useState(false)
    const [email, setEmail] = useState('')
    const [validEmail, setValidEmail] = useState(false)
    const [onSuccess, setOnSuccess] = useState(false)
    const disabled = (!validName || !validEmail ||!validPhoneNo)
    

    const USER_REGEX = /^[A-z]{3,23}$/;
    const EMAIL_REGEX = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
    const PHONE_NO_REGEX = /^(\d{3}[- ]?\d{3}[- ]?\d{4})$/;

    useEffect(() => {
        const result = USER_REGEX.test(name)
        setValidName(result)
    }, [name])

    useEffect(() => {
        const result = EMAIL_REGEX.test(email)
        setValidEmail(result)
    }, [email])

    useEffect(() => {
        const result = PHONE_NO_REGEX.test(phoneNo)
        setValidPhoneNo(result)
    }, [phoneNo])

    const handleSubmit = async (e)=> {
        e.preventDefault()
        const data = {
            Name: name,
            PhoneNo:phoneNo,
            Email:email
        }
        try {
            const response = await fetch('https://v1.nocodeapi.com/karthik_careerninja/google_sheets/sFFEEDdFfNPziuGD?tabId=Sheet1',{
                method: 'POST',
                headers: {
                    'Content-Type':'application/json'
                },
                body: JSON.stringify([[name, phoneNo, email, new Date().toLocaleDateString()]])
            });
            await response.json();
            setName('')
            setEmail('')
            setPhoneNo('')
            setOnSuccess(true)
            setTimeout(()=> {setOnSuccess(false)}, 2000)
        } catch(err) {
            console.log(err);
        }
    }

  return (
    <div ref={regRef} className='flex flex-col mt-10 w-full gap-4 mx-auto mb-4'>
        <h3 className='text-[#fd7e14] text-xl font-semibold uppercase text-center'>Fill out this form for registartion</h3>
        <div className='flex flex-col p-2 justify-center items-center'>
        <form onSubmit={handleSubmit} autoComplete='off'>
            <p className={`${onSuccess ? 'block' : 'hidden'} text-green-600`}>Submitted Successfully Thank you for registering!!</p>
            <label htmlFor="name" className='block text-white mb-1'>Name</label>
            <p className={`text-red-700 ${validName || !name ? 'hidden' : 'block'}`}>Enter a valid name!</p>
            <input type="text"
                id='name'
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder='Enter Your Name'
                required
                minLength={3}
                className='w-[20rem] rounded py-2 px-3 outline-none text-black text-base mb-2'
            />
            <label htmlFor="phone" className='block text-white mb-1'>Phone Number</label>
            <p className={`text-red-700 ${validPhoneNo || !phoneNo ? 'hidden' : 'block'}`}>Enter a valid Phone number!</p>
            <input type="text" 
                id='phone'
                value={phoneNo}
                onChange={e => setPhoneNo(e.target.value)}
                placeholder='Enter a Valid Phone No'
                // pattern="[0-9]{10}"
                required
                className='w-[20rem] rounded py-2 px-3 outline-none mb-2'
            />
            <label htmlFor="email" className='block text-white mb-1'>Email</label>
            <p className={`text-red-700 ${validEmail || !email ? 'hidden' : 'block'}`}>Enter a valid Email address!</p>
            <input type="email" 
                id='email'
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder='Enter your email address'
                required
                // pattern="[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$"
                className='w-[20rem] rounded py-2 px-3 outline-none'
            />
            
            <button type='submit' className={`block mt-3 px-7 py-2 rounded-lg  font-bold text-white 
           ${disabled ? 'bg-slate-400 cursor-wait' : 'bg-[#186cb8] cursor-pointer'} `} 
            disabled={!validEmail || !validName || !validPhoneNo}>Submit</button>
        </form>
        </div>
    </div>
    )
}

export default Registration