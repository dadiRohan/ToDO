import { useState } from 'react';
import axios from 'axios';  

export default function CreateTodo() {
    const [task, setTask] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const response = await axios.post('/api/add-todo', { task, description });
            console.log(response.data);

            // Clear the form inputs after successful submission
            setTask('');
            setDescription('');
        } catch (error) {
            console.error('Error creating todo:', error);
        }
    };

    return (
        <div>
            <h2>Create Todo</h2>
            <form onSubmit={handleSubmit} className="mb-3">
                <div className="mb-3">
                    <label>Task:</label>
                    <input
                        type="text"
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        className="form-control"
                    />
                </div>
                <div className="mb-3">
                    <label>Description:</label>
                    <textarea
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        className="form-control"
                    />
                </div>
                <button type="submit" className="btn btn-primary">
                    Create
                </button>
            </form>
        </div>
    );
}
