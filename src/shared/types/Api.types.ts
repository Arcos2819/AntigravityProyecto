export interface ApiTodo {
  id: number;
  todo: string;
  completed: boolean;
  userId: number;
}

export interface ApiResponse {
  todos: ApiTodo[];
  total: number;
  skip: number;
  limit: number;
}
