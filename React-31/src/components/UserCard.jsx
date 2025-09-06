import { useEffect, useState } from 'react'
import React from 'react'
import axios from 'axios'
import './Users.css'
import 'bootstrap/dist/css/bootstrap.min.css';
function UserCard({ users }) {
  return (
    <div className="users-list">
    <div className="text-center my-4">
      <h1 className="text-primary fw-bold">Welcome to Product Page</h1>
    </div>
      {users.map((person) => (
        <div className="container" key={person.id}>
          <p>{person.name} ({person.username})</p>
          <p><b>Phone:</b> {person.phone}</p>
          <p><b>Email:</b> {person.email}</p>
          <p><b>Website:</b> {person.website}</p>
          <p><b>Company:</b> {person.company.name}</p>
          <p><b>Address:</b> {person.address.street}, {person.address.city}</p>
        </div>
      ))}
    </div>
  )
}

export default UserCard