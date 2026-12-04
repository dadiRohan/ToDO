import CreateTodo from './CreateTodo';
import ListTodo from './ListTodo';

export default function Todo() {
    return (
        <>
            <div>
                <CreateTodo/>
                <ListTodo/>
            </div>
        </>
    );
}