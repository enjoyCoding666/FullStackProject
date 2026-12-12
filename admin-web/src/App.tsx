import { ItemPage } from './features/items/ItemPage'
import styles from './App.module.css'

function App() {
  return (
    <main className={styles.app}>
      <h1 className={styles.title}>数据列表</h1>
      <ItemPage />
    </main>
  )
}

export default App
