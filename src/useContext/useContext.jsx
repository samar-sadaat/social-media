import { createContext, useContext, useState, useEffect } from "react";
const UserContext = createContext();



export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(() => {
        // Load user data from localStorage on first render
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });

    useEffect(() => {
        if (user) {
            localStorage.setItem("user", JSON.stringify(user));
        } else {
            localStorage.removeItem("user");
        }
    }, [user]);

    // console.log(user)
    return (
        <UserContext.Provider value={{ user, setUser }}>
            {children}
        </UserContext.Provider>
    );
};


export const User = () => useContext(UserContext);