
import { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { UserContext } from '../context/userContext'

const ProtectedRoute = ({ children }) => {

    const { user, loading } = useContext(UserContext)

    if (loading) {
        return <div>Loading...</div>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    return children
}

export default ProtectedRoute


// import { Navigate } from 'react-router-dom'

// export function ProtectedRoute({children}){
//     const token = localStorage.getItem("token");

//     if(!token){
//         return <Navigate to="/login" replace />
//     }

//     return children;
// }