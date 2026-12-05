// // src/context/UserContext.jsx

// import { createContext, useState, useEffect } from "react";
// import api from "../config/axios";

// export const UserContext = createContext();

// export const UserProvider = ({ children }) => {

//     const [user, setUser] = useState(null);
//     const [loading, setLoading] = useState(true);

//     useEffect(() => {

//         const loadUser = async () => {

//             try {
//                 const response = await api.get('/api/user/me')

//                 if (response.data.success) {
//                     setUser(response.data.user)
//                 }

//             } catch (error) {
//                 setUser(null)

//             } finally {
//                 setLoading(false)
//             }

//             // const token = localStorage.getItem("token");

//             // if (!token) {
//             //     setLoading(false);
//             //     return;
//             // }

//             // try {

//             //     const response = await api.get(
//             //         "/api/user/me",
//             //         {
//             //             headers: {
//             //                 token
//             //             }
//             //         }
//             //     );

//             //     if (response.data.success) {
//             //         setUser(response.data.user);
//             //     }

//             // } catch (error) {
//             //     console.log(error);
//             // }

//             // setLoading(false);
//         };

//         loadUser();

//     }, []);

//     return (
//         <UserContext.Provider
//             value={{
//                 user,
//                 setUser,
//                 loading,
//                 loadUser
//             }}
//         >
//             {children}
//         </UserContext.Provider>
//     );
// };



import { createContext, useState, useEffect, useCallback } from "react";
import api from "../config/axios";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const loadUser = useCallback(async () => {

        try {

            const response = await api.get('/api/user/me');

            if (response.data.success && response.data.user) {
                setUser(response.data.user);
                return response.data.user;
            }

            setUser(null);
            return null;

        } catch (error) {

            console.log("Failed to load user:", error);
            setUser(null);
            return null;

        } finally {
            setLoading(false);
        }

    }, []);

    useEffect(() => {
        loadUser();
    }, [loadUser]);

    return (
        <UserContext.Provider
            value={{
                user,
                setUser,
                loading,
                loadUser
            }}
        >
            {children}
        </UserContext.Provider>
    );
};
