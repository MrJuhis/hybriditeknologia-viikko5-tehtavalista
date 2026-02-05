type Task = {
    id: string;
    text: string;
    done: boolean;
};

type Action =
    | { type: 'ADD'; text: string }
    | { type: 'TOGGLE'; id: string }
    | { type: 'SET'; tasks: Task[] };

export default function Reducer(state: Task[], action: Action): Task[] {
    switch (action.type) {
        case "ADD":
            return [
                ...state,
                { id: Date.now().toString(), text: action.text, done: false },
            ];

        case "TOGGLE":
            return state.map(task =>
                task.id === action.id
                    ? { ...task, done: !task.done }
                    : task
            );

        case "SET":
            return action.tasks;

        default:
            return state;
    }
}