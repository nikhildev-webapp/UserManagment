import React from 'react'

const UserCard = ({user}) => {
  return (
      <>
          <div style={styles.card}>
              <h3>{user.name}</h3>
              <p><strong>Email:</strong>{user.email}</p>
              <p><strong>Phone:</strong>{user.phone}</p>
              <p><strong>Company:</strong>{user.company.name}</p>
        </div>
      </>
  )
}

const styles = {
    card: {
        border: '1px solid #ccc',
        padding: '15px',
        margin: '10px',
        borderRadius: '10px',
        boxShadow: '2px 2px 5px rgba(0,0,0,0.1)',
        width:'250px'
    }
}
export default UserCard