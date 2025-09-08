import React from 'react'

function UserList({users,handleEditUser,handleDeleteUser}) {
  
  return (
    <div>
      <p className="fs-1 text-center text-info mt-5">User List</p>
      <table className="table text-center" >
        <thead>
          <tr>
            <th>ID</th>
            <th>userName</th>
            <th>DOB</th>
            <th>Mail</th>
          </tr>
        </thead>
        <tbody>
          {
            users.map((personObj)=>{
              return <tr key={personObj.id}>
                <td>{personObj.id}</td>
                <td>{personObj.userName}</td>
                <td>{personObj.date}</td>
                <td>{personObj.email}</td>
                <td>
                  <button onClick={()=>{handleDeleteUser(personObj.id)}} className='btn btn-danger'>Del</button>
                </td>
                <td>
                  <button onClick={()=>{handleEditUser(personObj)}} className='btn btn-warning'>Edit</button>
                </td>
              </tr>
            })
          }
        </tbody>
      </table>
    </div>
  )
}

export default UserList