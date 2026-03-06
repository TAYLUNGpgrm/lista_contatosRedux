import { useDispatch } from 'react-redux'
import * as S from './styles'
import { remover } from '../../store/contacts'
import { Contato as ContatoType } from '../../models/Contato'

type Props = ContatoType

const Contato = ({ nome, email, telefone, id }: Props) => {
  const dispatch = useDispatch()

  return (
    <S.Card>
      <S.Nome>{nome}</S.Nome>
      <S.Info>📧 {email}</S.Info>
      <S.Info>📞 {telefone}</S.Info>
      <S.BarraAcoes>
        <S.Botao>Editar</S.Botao>
        <S.BotaoRemover onClick={() => dispatch(remover(id))}>
          Remover
        </S.BotaoRemover>
      </S.BarraAcoes>
    </S.Card>
  )
}

export default Contato
