import React, { useState } from 'react'

export const Login = ({loginData}) => {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const submitHandler = (e) => {
        e.preventDefault();

        loginData(email, password);
        

        setEmail('');
        setPassword('');
    }

    return (
        <div className='w-full h-screen bg-black text-white flex items-center justify-center'>
            <div className='bg-emerald-900 w-1/2 sm:w-4/12 rounded p-4'>
                <div className='text-center text-2xl font-bold'>
                    <h1>Login</h1>
                </div>
                <div className='mt-4'>
                    <form className='flex flex-col p-2 gap-4 items-center'>
                        <input type="text" 
                        value={email} 
                        className='border-2 outline-none rounded-full px-4 py-2 w-2/2' placeholder='Enter your email' 
                        onChange={(e) => {
                            setEmail(e.target.value);
                        }}/>
                        <input type="text" 
                        value={password}
                        className='border-2 outline-none rounded-full px-4 w-2/2 py-2' placeholder='Enter your password' 
                        onChange={(e) => {
                            setPassword(e.target.value);
                        }}/>
                        <button className='bg-red-500 hover:bg-red-600 transition-all cursor-pointer py-2 w-1/2 rounded font-bold tracking-wider'
                        onClick={(e) => {
                            submitHandler(e);
                        }}>Login</button>
                    </form>
                </div>
            </div>
        </div>
    )
}
