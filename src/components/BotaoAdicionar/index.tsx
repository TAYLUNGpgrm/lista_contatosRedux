import styled from 'styled-components'

const Circulo = styled.button`
  display: flex;
  justify-content: center;
  align-items: center;
  height: 64px;
  width: 64px;
  background-color: #44bd32;
  color: #fff;
  position: fixed;
  bottom: 40px;
  right: 40px;
  border-radius: 50%;
  font-size: 40px;
  border: none;
  cursor: pointer;
`

const BotaoAdicionar = () => <Circulo>+</Circulo>

export default BotaoAdicionar
