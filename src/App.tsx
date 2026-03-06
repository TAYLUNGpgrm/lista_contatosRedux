import EstiloGlobal from './styles'
import ListaDeContatos from './containers/Contato'
import Formulario from './containers/Formulario'
import BotaoAdicionar from './components/BotaoAdicionar'

function App() {
  return (
    <>
      <EstiloGlobal />
      <Formulario />
      <ListaDeContatos />
      <BotaoAdicionar />
    </>
  )
}

export default App
