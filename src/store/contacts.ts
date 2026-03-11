import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import { Contato } from '../models/Contato'

type ContactsState = {
  itens: Contato[]
}

const initialState: ContactsState = {
  itens: [
    {
      id: 1,
      nome: 'Alef Dutra',
      email: 'alef@ebac.com',
      telefone: '1199999999',
    },
  ],
}

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    remover: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter((c) => c.id !== action.payload)
    },
    editar: (state, action: PayloadAction<Contato>) => {
      const indexDoContato = state.itens.findIndex(
        (c) => c.id === action.payload.id,
      )
      if (indexDoContato >= 0) {
        state.itens[indexDoContato] = action.payload
      }
    },
    adicionar: (state, action: PayloadAction<Contato>) => {
      const contatoJaExiste = state.itens.find(
        (c) =>
          c.nome.toLowerCase() === action.payload.nome.toLowerCase() ||
          c.email.toLowerCase() === action.payload.email.toLowerCase() ||
          c.telefone === action.payload.telefone,
      )

      if (contatoJaExiste) {
        alert('Já existe um contato com este nome, e-mail ou telefone')
      } else {
        state.itens.push(action.payload)
      }
    },
  },
})

export const { remover, editar, adicionar } = contactsSlice.actions
export default contactsSlice.reducer
