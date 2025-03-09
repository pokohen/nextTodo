"use server";

var TODOS: string[] = ["go to the market", "buy a new car"];

export const getTodos = async () => {
  return TODOS;
};

export const createTodo = async (data: string) => {
  // sleep 1
  // 로딩등 구현 가능
  await new Promise((resolve) => setTimeout(resolve, 1000));

  TODOS.push(data);
  return TODOS;
};
