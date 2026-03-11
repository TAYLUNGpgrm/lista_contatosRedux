import { useSelector } from 'react-redux'
import Contato from '../../components/Contato'
import { RootState } from '../../store'
import { Contato as ContatoModel } from '../../models/Contato'
import * as S from './styles'

const ListaDeContatos = () => {
  const { itens } = useSelector((state: RootState) => state.contacts)

  return (
    <S.Container>
      <S.Titulo>Minha Lista de Contatos</S.Titulo>
      <ul>
        {itens.map((c: ContatoModel) => (
          <li key={c.id}>
            <Contato
              id={c.id}
              nome={c.nome}
              email={c.email}
              telefone={c.telefone}
            />
          </li>
        ))}
      </ul>
    </S.Container>
  )
}

export default ListaDeContatos
