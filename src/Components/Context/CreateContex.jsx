import { createContext, useContext } from 'react'

// eslint-disable-next-line react-refresh/only-export-components
export const TodoContext = createContext()

export const UseTodoContext = () => useContext(TodoContext)
