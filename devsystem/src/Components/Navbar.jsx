import { Link } from 'react-router-dom'
import "../Style/Nav.scss"
import { useAuth } from '../Context/AuthContext.jsx'

export default function Navbar() {

  const { logado, setLogado} = useAuth();

  console.log("status", logado)
   
function sair(){
  //Remove a autenticação 
  sessionStorage.removeItem("logado");

  //Atualiza o estado de logado para false
  setLogado(false);

  //Rediciona para o login
  window.location.replace("/");
}

  return (
    <nav>
        <section className='container'>
          {/*<Link to={"/"}>Login</Link>*/}
          {!logado && (
            <>
            <Link to={"/"}>Login</Link>
            </>
          )}
            <Link to={"/sobre"}>Sobre</Link>

            {logado && (
              <>
                <button className='btn-sair' onClick={sair}>
                  Sair
                </button>
              </>
            )}
        </section>
    </nav>
  )
}
