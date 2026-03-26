import { createStore } from 'redux'

const defaultState = [
  { id: 1, title: 'Велосипед', count: 5 },
  { id: 2, title: 'Самокат', count: 4 },
  { id: 3, title: 'Гантели', count: 7 },
  { id: 4, title: 'Ракетки', count: 1 },
]

const INCREMENT = 'cart/increment'
const DECREMENT = 'cart/decrement'
const ADD_ITEM = 'cart/addItem'

const cartReducer = (state = defaultState, action) => {
  switch (action.type) {
    case INCREMENT:
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, count: Math.min(item.count + 1, 25) }
          : item,
      )

    case DECREMENT: {
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, count: Math.max(item.count - 1, 0) }
            : item,
        )
        .filter((item) => item.count > 0)
    }

    case ADD_ITEM:
      return [...state, action.payload]

    default:
      return state
  }
}

export const incrementItem = (id) => ({ type: INCREMENT, payload: id })
export const decrementItem = (id) => ({ type: DECREMENT, payload: id })
export const addItem = (item) => ({ type: ADD_ITEM, payload: item })

export const store = createStore(cartReducer)
