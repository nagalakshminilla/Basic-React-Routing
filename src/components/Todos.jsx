import { useState, useEffect } from 'react';

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchTodos = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/todos');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setTodos(data.slice(0, 10)); // Get only first 10 todos
        setLoading(false);
      } catch (error) {
        console.error('Error fetching todos:', error);
        setError(error.message);
        setLoading(false);
      }
    };

    fetchTodos();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">
          <h2>Loading todos...</h2>
          <p>Please wait while we fetch your todos</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="error">
          <h2>Error Loading Todos</h2>
          <p>{error}</p>
          <p>Please try refreshing the page or check your connection.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="content">
        <h1>Todos List</h1>
        <p>Showing first 10 todos from JSONPlaceholder API</p>
        
        <div style={styles.todosGrid}>
          {todos.map(todo => (
            <div 
              key={todo.id} 
              style={{
                ...styles.todoCard,
                borderLeft: todo.completed ? '4px solid #2ecc71' : '4px solid #e74c3c'
              }}
            >
              <h3 style={styles.todoTitle}>{todo.title}</h3>
              <div style={{
                ...styles.todoStatus,
                backgroundColor: todo.completed ? '#2ecc71' : '#e74c3c'
              }}>
                {todo.completed ? '✓ Completed' : '✗ Not Completed'}
              </div>
              <div style={styles.todoId}>ID: {todo.id}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const styles = {
  todosGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
    gap: '1.5rem',
    marginTop: '2rem',
    width: '100%',
    maxWidth: '1200px',
  },
  todoCard: {
    backgroundColor: 'white',
    borderRadius: '10px',
    padding: '1.5rem',
    boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
    transition: 'all 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    minHeight: '180px',
  },
  todoTitle: {
    color: '#2c3e50',
    fontSize: '1.1rem',
    lineHeight: '1.5',
    marginBottom: '1rem',
    fontWeight: '500',
  },
  todoStatus: {
    color: 'white',
    padding: '0.4rem 1rem',
    borderRadius: '20px',
    fontWeight: 'bold',
    fontSize: '0.9rem',
    display: 'inline-block',
    alignSelf: 'flex-start',
    marginBottom: '0.5rem',
  },
  todoId: {
    color: '#7f8c8d',
    fontSize: '0.85rem',
    textAlign: 'right',
    fontStyle: 'italic',
  },
};

export default Todos;