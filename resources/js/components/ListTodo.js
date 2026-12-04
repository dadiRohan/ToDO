import { useState, useEffect } from 'react';
import axios from 'axios';

export default function ListTodo() {
    const [todos, setTodos] = useState([]);
    const [selectedTodo, setSelectedTodo] = useState(null);

    useEffect(() => {
        const fetchTodos = async () => {
            try {
                const response = await axios.get('/api/list-todo');
                setTodos(response.data.data || []);
            } catch (error) {
                console.error('Error fetching todos:', error);
            }
        };

        const interval = setInterval(fetchTodos, 5000); // Fetch todos every 5 seconds
        fetchTodos();

        return () => clearInterval(interval);
    }, []);

    const handleShowTodo = async (todo) => {
        try {
            const response = await axios.get(`/api/show-todo/${todo.id}`);
            setSelectedTodo(response.data.data || todo);
        } catch (error) {
            console.error('Error fetching todo details:', error);
            setSelectedTodo(todo);
        }
    };

    const handleDeleteTodo = async (id) => {
        try {
            await axios.delete(`/api/delete-todo/${id}`);
            setTodos((prevTodos) => prevTodos.filter((t) => t.id !== id));
        } catch (error) {
            console.error('Error deleting todo:', error);
        }
    };

    const handleUpdateTodo = async (e) => {
        e.preventDefault();
        try {   
            await axios.put(`/api/update-todo/${selectedTodo.id}`, {
                task: selectedTodo.task,
                description: selectedTodo.description,
            });
            setTodos((prevTodos) =>
                prevTodos.map((t) => (t.id === selectedTodo.id ? selectedTodo : t))
            );
            setSelectedTodo(null);
        } catch (error) {
            console.error('Error updating todo:', error);
        }
    }

    return (
        <div>
            <h2>TO-DO List</h2>
            <ul>
                {todos.map((todo) => (
                    <li key={todo.id}>
                        <strong>{todo.task}</strong>: {todo.description}{' '}
                        
                        <button 
                            type="button" 
                            className="btn btn-info" 
                            onClick={() => handleShowTodo(todo)}
                        >
                            Show
                        </button>

                        <button 
                            type="button" 
                            className="btn btn-danger" 
                            onClick={() => handleDeleteTodo(todo.id)}
                        >
                            Delete
                        </button>
                    </li>
                ))}
            </ul>

            {/* Single reusable Bootstrap Modal controlled by React state */}
            {selectedTodo && (
                <>
                    <div className="modal-backdrop fade show"></div>
                    <div 
                        className="modal fade show d-block" 
                        tabIndex="-1" 
                        role="dialog"
                        aria-modal="true"
                    >
                        <div className="modal-dialog">
                            <div className="modal-content">
                                <div className="modal-header">
                                    <h5 className="modal-title">Show Todo</h5>
                                    <button 
                                        type="button" 
                                        className="btn-close" 
                                        aria-label="Close"
                                        onClick={() => setSelectedTodo(null)}
                                    ></button>
                                </div>
                                <div className="modal-body">

                                    <form onSubmit={handleUpdateTodo}>
                                        <input
                                            type="text"
                                            value={selectedTodo.task}
                                            onChange={(e) =>
                                                setSelectedTodo((todo) => ({
                                                    ...todo,
                                                    task: e.target.value,
                                                }))
                                            }
                                            className="form-control mb-2"
                                        />
                                        <textarea
                                            value={selectedTodo.description}
                                            onChange={(e) =>
                                                setSelectedTodo((todo) => ({
                                                    ...todo,
                                                    description: e.target.value,
                                                }))
                                            }
                                            className="form-control"
                                        />
                                        <button type="submit" className="btn btn-primary mt-3">
                                            Update
                                        </button>
                                    </form>

                                </div>
                                <div className="modal-footer">
                                    <button 
                                        type="button" 
                                        className="btn btn-secondary" 
                                        onClick={() => setSelectedTodo(null)}
                                    >
                                        Close
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
