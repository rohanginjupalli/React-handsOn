import React from 'react'
import {useForm} from 'react-hook-form'

function Form() {
    let {register,handleSubmit,formState:{errors}} = useForm()
    function onFormSubmit(obj){
        console.log(obj);
    }
  return <div>
    <h1 className="text-center text-info display-3">Login Form</h1>
    <form className="w-25 mx-auto mt-5" onSubmit={handleSubmit(onFormSubmit)}>

        <input 
        type="text"
        className="form-control mb-3"
        placeholder='Enter your Name'
        {...register('fullName',{required:true,minLength:3})}
        />
{errors.fullName?.type === 'required' && (
  <p className="text-danger">Username is Required</p>
)}
{errors.fullName?.type === 'minLength' && (
  <p className="text-danger">AtLeast 3 characters</p>
)}
        <input 
            type="email"
            className="form-control mb-3"
            placeholder='Enter your Email' 
            {...register('email',{required:true})}
        />
        <input 
            type="password"
            className="form-control mb-3"
            placeholder='Enter Password' 
            {...register('password',{minLength:6})}
        />
{errors.password?.type === 'minLength' && (
  <p className="text-danger">AtLeast 6 characters</p>
)}
        <input 
            type="password"
            className="form-control mb-3"
            placeholder='ReEnter Password' 
            {...register('confirmPassword')}
        />
{errors.confirmPassword?.type === 'minLength' && (
  <p className="text-danger">AtLeast 6 characters</p>
)}        
        
    <input type="number" className="form-control mb-3" placeholder='Enter the age..' {...register('age',{min:18})} />
{errors.age?.type === 'min' && (
  <p className="text-danger">Age should be Above 18</p>
)}  
        <div className="form-check">
            <input
                type="checkbox"
                value="Html"
                {...register("Technologies")}
                className="form-check-input"
                id="techHtml"
            />
                <label className="form-check-label" htmlFor="techHtml">Html</label>
        </div>

        <div className="form-check">
            <input
                type="checkbox"
                value="React"
                {...register("Technologies")}
                className="form-check-input"
                id="techReact"
            />
             <label className="form-check-label" htmlFor="techReact">React</label>
        </div>

    <button type="submit" className='btn btn-success'>Submit</button>
        
    </form>
  </div>
}

export default Form