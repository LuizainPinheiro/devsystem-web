import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../Context/AuthContext.jsx';

export default function RouterLogic({children}) {
    const { logado } = useAuth();

    if (logado) {
        return <Navigate to="/" replace />;
    }
        
    //Exibe o conteúdo das rotas filhas se o usuário estiver logado
  return <Outlet /> ;
}
