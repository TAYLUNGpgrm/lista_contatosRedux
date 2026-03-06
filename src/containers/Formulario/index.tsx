import { FormEvent, useState } from 'react'
import { useDispatch } from 'react-redux'
import { adicionar } from '../../store/contacts'
import * as S from './styles'

const Formulario = () => {
  const dispatch = useDispatch()

  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [telefone, setTelefone] = useState('')

  const cadastrarContato = (evento: FormEvent) => {
    evento.preventDefault()

    dispatch(
      adicionar({
        nome,
        email,
        telefone,
        id: Math.floor(Math.random() * 1000),
      }),
    )

    // Limpa os campos após o cadastro
    setNome('')
    setEmail('')
    setTelefone('')
  }
  return (
    <S.MainContainer>
      <h2>Novo Contato</h2>
      <S.Form onSubmit={cadastrarContato}>
        <S.Campo
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          type="text"
          placeholder="Nome Completo"
          required
        />
        {/* ... outros campos ... */}
        <S.BotaoSalvar type="submit">Cadastrar</S.BotaoSalvar>
      </S.Form>
    </S.MainContainer>
  )
}

export default Formulario
