import { useEffect, useState } from 'react'
import { listAllUsers, toggleAdmin } from '../services/adminService'

function Admin() {
    const [allUsers, setAllUsers] = useState([])

    useEffect(() => {
        async function loadUsers() {
            const users = await listAllUsers()
            setAllUsers(users)
        }

        loadUsers()
    }, [])

    async function handleToggleAdmin(userId) {
        const updated = await toggleAdmin(userId)
    }

    return (
        <div>
            <h1>Admin panel</h1>
            {allUsers.map(user => (
                <div key={user._id}>
                    <p>Name: {user.username}</p>
                    <p>Created At: {user.createdAt}</p>
                    <p>Role: {user.role || 'none'}</p>
                    <button onClick={() => handleToggleAdmin(user._id)}>Toggle Admin</button>
                    <hr />
                </div>
            ))}
        </div>
    )
}

export default Admin