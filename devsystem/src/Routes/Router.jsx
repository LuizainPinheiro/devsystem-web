import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "../Context/AuthContext.jsx";
import {Login, Sobre, HomeLogado, Pessoas} from "../Pages"
import {RouterLogic, Navbar} from "../Components"

export default function Router() {

  const {logado} = useAuth();

  return (
    <BrowserRouter>
         <Navbar />

        <Routes>
           <Route 
            path="/" 
            element= {
              logado
                ? <Navigate to="/homeLogado" />
                : <Login />
            } 
          />

           <Route path="/sobre" element={<Sobre />} />

           <Route element={RouterLogic}>
            <Route path="/homeLogado" element={<HomeLogado />} />
            <Route path="/pessoas" element={<Pessoas />} />
          </Route>  
      

          
          {/* 
          <Route 
            path="/homeLogado" 
            element= {
              <RouterLogic>
                  <HomeLogado />
              </RouterLogic>
            } 
          />

          <Route
            path="/pessoas"
            element={
              <RouterLogic>
                <Pessoas />
              </RouterLogic>
            }
          />*/}

          // Rota para redirecionar qualquer rota não encontrada para a página de login
          <Route path="*" element={<Navigate to="/" replace />} />
           
        </Routes>
    </BrowserRouter>
  )
}