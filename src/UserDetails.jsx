import React from 'react'

const userDetails = ({ user }) => {
  if(!user) return null;

  return (
    <div className="user-details" style={{marginTop:20, padding:16, border:'1px solid #ccc', borderRadius: 8}}>
      <h3>User Details</h3>
      <p><strong>Name:</strong>{user.name}</p>
      <p><strong>UserName:</strong>{user.username}</p>
      <p><strong>Email:</strong>{user.email}</p>
      <p><strong>Phone No:</strong>{user.phone}</p>
    </div>
  )
}



export default userDetails