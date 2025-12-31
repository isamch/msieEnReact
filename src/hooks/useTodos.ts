import type { Todo } from "../types/todo";

import { useState, useEffect } from "react";

// Données initiales simulées
const initialTodos: Todo[] = [
  { id: "1", title: "Apprendre React Hook Form", completed: false },
  { id: "2", title: "Comprendre Zod", completed: true },
  { id: "3", title: "Maîtriser React Query", completed: false },
];

// Simulation d'un fetch asynchrone
const fetchTodos = (): Promise<Todo[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(initialTodos);
    }, 500);
  });
};

// Hook pour récupérer les todos
export const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    fetchTodos().then((data) => {
      setTodos(data);
    });
  }, []);

  return todos;
};

// Hook pour ajouter un todo
export const useAddTodo = (itemTodo: Todo) => {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    fetchTodos().then((data) => {
      data.push(itemTodo)
      setTodos(data);
    });
  }, []);

  return todos;
};

// Hook pour basculer l'état completed d'un todo
export const useToggleTodo = (id: string, completed: boolean) => {

  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    fetchTodos().then((data) => {
      data.map((item) => {
        if (item.id == id) {
          item.completed = completed;
        }
      });
      setTodos(data);
    });
  }, []);
  return todos;
};
