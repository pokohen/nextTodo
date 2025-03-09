'use client'

import { useMutation, useQuery } from "react-query"
import { getTodos, createTodo } from "../actions/todo-actions"
import { useState } from "react"
import { error } from "console";
import { queryClient } from "../config/ReactQueryProvier";

export default function TodosPage() {

    const [todoInput, setTodoInput] = useState("");

    const todosQuery = useQuery({
        queryKey: ["todos"],
        queryFn: ()=> getTodos(),
    });

    const createTodoMutation = useMutation({
        mutationFn: async () => {
            if (todoInput === "") throw new Error("Todo is empty");
            return createTodo(todoInput);
        },
        onSuccess: (TODOS) => {
            console.log('SUCCESS');
            console.log(TODOS);
            setTodoInput("");
            // todosQuery.refetch();
            queryClient.invalidateQueries(["todos"]);
        },
        onError: (error: any) => {
            alert(error.message);
        }
    })

    return (
        <div>
            <h1>Todo List</h1>
            { /* Todo List 생성하는 부분 */ }

            <input type="text" value={todoInput} onChange={(e) => { setTodoInput(e.target.value)}} />
            <button onClick={() => createTodoMutation.mutate()}>
                {createTodoMutation.isLoading ? "Loading..." : "Create Todo"}
            </button>

            { /* Todo List 보여주는 부분 */ }
            {todosQuery.isLoading && <div>Loading...</div>}
            {todosQuery.data &&
                todosQuery.data.map((todo, index) => (
                    <p key={index}>
                        {todo}
                    </p>
                ))
            }

        </div>
    )
}
