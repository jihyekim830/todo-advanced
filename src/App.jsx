import TodoProvider from '@contexts/TodoContext.jsx';
import { Header, TodoList, Footer } from '@components';

function App() {
  return (
    <>
      <Header />
      <main className="flex-center grow-[1]">
        <TodoProvider>
          <TodoList />
        </TodoProvider>
      </main>
      <Footer />
    </>
  );
}

export default App;
