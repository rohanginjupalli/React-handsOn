import UserList from './UserList'
import UserForm from './UserForm'
import { useState } from 'react'
import axios from 'axios'

function UserInfo() {

  const [users,setUsers] = useState([])
  // functions to modify the state 
  const handleCreateUser = async (newUser)=>{
    // make an post request to the local api 
    try{
      const response = await axios.post('http://localhost:3000/users/',newUser)
      setUsers([...users,response.data]);
      if (response.status === 201) {
      console.log("User created successfully!");
    }
    }catch(error){
      console.error("The error occured while creating an user : ",error);
    }
    
  }
  const handleEditUser = ()=>{}
  const handleDeleteUser = ()=>{}
  return (
    <div className='row'>
      <div className='col-md-6 d-flex justify-content-center align-items-center ' >
        <UserForm handleCreateUser={handleCreateUser} />
      </div>
      <div className='col-md-6' >
        <UserList />
      </div>
    </div>
  )
}

export default UserInfo