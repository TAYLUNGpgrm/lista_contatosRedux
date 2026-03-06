import styled from 'styled-components'

export const Card = styled.div`
  background-color: #fff;
  padding: 16px;
  margin-bottom: 16px;
  border-radius: 8px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
`

export const Nome = styled.h3`
  font-size: 18px;
  margin-bottom: 8px;
`

export const Info = styled.p`
  font-size: 14px;
  color: #666;
  margin-bottom: 4px;
`

export const BarraAcoes = styled.div`
  border-top: 1px solid rgba(0, 0, 0, 0.1);
  padding-top: 12px;
  margin-top: 12px;
`

export const Botao = styled.button`
  font-weight: bold;
  font-size: 12px;
  color: #fff;
  padding: 8px 12px;
  border: none;
  cursor: pointer;
  background-color: #2f3640;
  border-radius: 8px;
  margin-right: 8px;
`

export const BotaoRemover = styled(Botao)`
  background-color: #c23616;
`
