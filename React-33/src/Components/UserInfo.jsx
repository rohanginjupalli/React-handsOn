  import UserList from './UserList'
  import UserForm from './UserForm'
  import { useEffect, useState } from 'react'
  import axios from 'axios'
  import {Modal} from 'react-bootstrap'
  import {useForm} from 'react-hook-form'
  function UserInfo() {

    const [users,setUsers] = useState([])
    const [error,setError] = useState('')
    const {register,handleSubmit,setValue} = useForm();
    // to deal with modal component
    const [show , setShow] = useState(false)
    const handleShow = ()=>{
      setShow(true)
    }
    const handleClose = ()=>{
      setShow(false)
    }
    const saveModifiedUser = async (modifiedUserObject)=>{
      try {
    // send PUT request with updated user data
    const response = await axios.put(
      `http://localhost:3000/users/${modifiedUserObject.id}`,
      modifiedUserObject
    );

    // update the state so UI reflects changes
    setUsers(
      users.map((u) => (u.id === modifiedUserObject.id ? response.data : u))
    );

    setError('');
    handleClose(); // close modal after success
  } catch (error) {
    console.error("Error updating user:", error.message);
    setError(error.message);
  }      
    }
    // functions to modify the state 
    const handleCreateUser = async (newUser)=>{
      // make an post request to the local api 
      try{
        const response = await axios.post('http://localhost:3000/users/',newUser)
        setUsers([...users,response.data]);
        if (response.status === 201) {
        console.log("User created successfully!");
        setError('')
        }
        if(response.status === 404){
          console.log("An error occured while creating ");
          setError(response.statusText)
        }
      }catch(error){
        console.error("The error occured while creating an user : ",error.message);
        setError(error.message)
      }
      
    }
    useEffect(()=>{
      const getUsers = async ()=>{
        const response = await axios.get('http://localhost:3000/users/');
        setUsers(response.data);
      }
      getUsers();
    }
    ,[])
    const handleEditUser = (userObjectToEdit)=>{  
      console.log(userObjectToEdit);
      // to open the modal
      handleShow()
      // to show the prevvalue to edit
       //display data of existing user in edit form
      setValue("id", userObjectToEdit.id);
      setValue("userName", userObjectToEdit.userName);
      setValue("date", userObjectToEdit.dob);
      setValue("email", userObjectToEdit.email);
    }
    const handleDeleteUser = async (id)=>{
      const response = await axios.delete(`http://localhost:3000/users/${id}`);
        const renderedUsers = users.filter((user)=>{
        return user.id != id
      })
      setUsers(renderedUsers)
    }
    
    return (
      <div className='row'>
        <div className='col-md-6 d-flex justify-content-center align-items-center ' >
          {error.length !== 0 && <p className='text-danger fs-2 text-center'>{error}</p>}
          <UserForm handleCreateUser={handleCreateUser} />
        </div>
        <div className='col-md-6' >
          <UserList users={users} handleEditUser={handleEditUser} handleDeleteUser={handleDeleteUser} />
        </div>
        {/* modal to update the user object resoource */}
  <Modal show={show}>   
      <Modal.Dialog>

        <Modal.Header closeButton>
          <Modal.Title>Modal title</Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <form onSubmit={handleSubmit(saveModifiedUser)} >
            <input disabled type="text" {...register('id')}  className="mb-3 form-control" placeholder='ID' />
            <input type="text" {...register('userName')}  className="mb-3 form-control" placeholder='UserName' />
            <input type="date" {...register('date')}  className="mb-3 form-control" placeholder='Date' />
            <input type="email" {...register('email')} className="mb-3 form-control" placeholder='Email' />
            <button type="submit" className='btn btn-success'>
              Save
            </button>
          </form>
        </Modal.Body>
      </Modal.Dialog>

  </Modal>         
      </div>
    )
  }

  export default UserInfo
