import React, {useEffect, useReducer} from 'react';
import { View, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import TodoInput from '../components/TodoInput';
import TodoItem from '../components/TodoItem';
import Reducer from "../hooks/Reducer";

export default function Home() {
    const [tasks, dispatch] = useReducer(Reducer, []);

    useEffect(() => {
        loadTasks();
    }, []);

    useEffect(() => {
        AsyncStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

    const loadTasks = async () => {
        const data = await AsyncStorage.getItem('tasks');
        if (data) {
            dispatch({type: "SET", tasks: JSON.parse(data)});
        }
    };

    return (
        <View style={styles.container}>
            <TodoInput onAdd={(text) => dispatch({type: "ADD", text})} />

            {tasks.map(task => (
                <TodoItem
                    key={task.id}
                    text={task.text}
                    done={task.done}
                    onPress={() => dispatch({type: "TOGGLE", id: task.id})
                }
                />
            ))}

        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
    },
    title: {
        fontSize: 24,
        textAlign: 'center',
        marginBottom: 20,
    },
});
