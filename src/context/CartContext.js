import React, { createContext, useContext, useMemo, useReducer } from 'react'

const CartContext = createContext(null)

function clampQty(qty) {
  const n = Number(qty)
  if (!Number.isFinite(n)) return 1
  return Math.max(1, Math.floor(n))
}

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product } = action
      const existing = state.items[product.id]
      const nextQty = clampQty((existing?.qty ?? 0) + 1)

      return {
        ...state,
        items: {
          ...state.items,
          [product.id]: {
            product,
            qty: nextQty
          }
        }
      }
    }

    case 'REMOVE_ITEM': {
      const { productId } = action
      if (!state.items[productId]) return state
      const next = { ...state.items }
      delete next[productId]
      return { ...state, items: next }
    }

    case 'SET_QTY': {
      const { productId, qty } = action
      const existing = state.items[productId]
      if (!existing) return state
      const nextQty = clampQty(qty)
      return {
        ...state,
        items: {
          ...state.items,
          [productId]: { ...existing, qty: nextQty }
        }
      }
    }

    case 'CLEAR': {
      return { ...state, items: {} }
    }

    default:
      return state
  }
}

const initialState = {
  items: {}
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState)

  const value = useMemo(() => {
    const lineItems = Object.values(state.items)
    const totalItems = lineItems.reduce((sum, li) => sum + li.qty, 0)
    const subtotal = lineItems.reduce((sum, li) => sum + li.qty * li.product.price, 0)

    return {
      itemsById: state.items,
      lineItems,
      totalItems,
      subtotal,
      addToCart: (product) => dispatch({ type: 'ADD_ITEM', product }),
      removeFromCart: (productId) => dispatch({ type: 'REMOVE_ITEM', productId }),
      setQty: (productId, qty) => dispatch({ type: 'SET_QTY', productId, qty }),
      clearCart: () => dispatch({ type: 'CLEAR' })
    }
  }, [state.items])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}

