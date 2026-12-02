import React, { createContext, useContext, useState } from 'react'


const AuthContext = createContext();

export function AuthProvider({children}) {
    const [logado, setLogado ] = useState(
        sessionStorage.getItem("logado") === "true"
    )
 
  return (
    <AuthContext.Provider value ={{logado, setLogado}}>
        {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
    return useContext(AuthContext)
}
