import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addItem, decrementItem, incrementItem } from './store.js'
import './App.css'

function App() {
  const cart = useSelector((state) => state)
  const dispatch = useDispatch()

  const nextId = useMemo(() => {
    const maxId = cart.reduce((max, item) => Math.max(max, item.id), 0)
    return maxId + 1
  }, [cart])

  const onAddItem = () => {
    const title = prompt('Введите название товара:')

    if (!title || !title.trim()) {
      return
    }

    dispatch(
      addItem({
        id: nextId,
        title: title.trim(),
        count: 1,
      }),
    )
  }

  return (
    <main className="basket">
      <h1 className="title">Корзина товаров</h1>

      <button className="add-btn" onClick={onAddItem}>
        Добавить товар
      </button>

      <ul className="list">
        {cart.map((item) => (
          <li key={item.id} className="item">
            <span className="name">{item.title}</span>

            <div className="controls">
              <button
                className="action"
                type="button"
                onClick={() => dispatch(incrementItem(item.id))}
              >
                +
              </button>
              <span className="count">{item.count}</span>
              <button
                className="action"
                type="button"
                onClick={() => dispatch(decrementItem(item.id))}
              >
                -
              </button>
            </div>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default App
