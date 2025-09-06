import React from 'react'
import UserCard from './UserCard';
import axios from 'axios';
import { useEffect, useState } from 'react'

function Users(){
    const [usersDetails,setUsersDetails] = useState([]);
    useEffect(()=>{
        const fetchUsers = async ()=>{
            try{
                const usersResponse = await axios.get('https://jsonplaceholder.typicode.com/users')
                setUsersDetails(usersResponse.data)

            }catch(err){
                console.error("The error oocured while fetching the response : ",err)
            }
        }
        fetchUsers();
    },[])
  return (
    <div>
      <UserCard users={usersDetails} />
    </div>
  )
}

export default Users