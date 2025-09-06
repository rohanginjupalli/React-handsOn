import React from 'react'
import { useForm } from 'react-hook-form'

function UserForm({handleCreateUser}) {
  const {register,handleSubmit} = useForm()

  return <div>
    <p className="fs-1 text-center text-info mt-5">Create User</p>
    <form className="p-4 bg-light" onSubmit={handleSubmit(handleCreateUser)}>
      <input type="text" {...register('userName')}  className="mb-3 form-control" placeholder='UserName' />
      <input type="date" {...register('date')}  className="mb-3 form-control" placeholder='Date' />
      <input type="email" {...register('email')} className="mb-3 form-control" placeholder='Email' />
      <button type="submit" className="btn btn-primary" >Submit</button>
    </form>
  </div>
}

export default UserForm