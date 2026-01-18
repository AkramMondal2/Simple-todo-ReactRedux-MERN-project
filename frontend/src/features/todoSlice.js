import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

const initialState = {
  todos: [],
  loading: false,
  error: null,
};

//Fetching All Todos

export const fetchTodos = createAsyncThunk(
  "todo/fetchAll",
  async (_, thunkApi) => {
    try {
      const response = await axios.get("http://localhost:3000/getTodos");
      return response.data.data;
    } catch (error) {
      thunkApi.rejectWithValue(error.response.data);
    }
  }
);

//Add todos:-

export const addTodo = createAsyncThunk("todo/add", async (data, thunkApi) => {
  try {
    const response = await axios.post("http://localhost:3000/create", data);
    return response.data.data;
  } catch (error) {
    return thunkApi.rejectWithValue(error.response.data);
  }
});

//Delete Todos:-

export const deleteTodo = createAsyncThunk(
  "todo/delete",
  async (id, thunkApi) => {
    try {
      await axios.delete(`http://localhost:3000/deleteTodo/${id}`);
      return id;
    } catch (error) {
      return thunkApi.rejectWithValue(error.response.data);
    }
  }
);

//Update Todos:-

export const updateTodo = createAsyncThunk(
  "todo/update",
  async ({ data, id }, thunkApi) => {
    try {
      const response = await axios.put(
        `http://localhost:3000/update/${id}`,
        data
      );
      return response.data.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error.response.date);
    }
  }
);

export const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      //Fetch:-
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        (state.loading = false), (state.todos = action.payload || []);
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        (state.loading = false), (state.error = action.payload);
      })

      //Add
      .addCase(addTodo.fulfilled, (state, action) => {
        if (action.payload) {
          state.todos.push(action.payload);
        }
      })

      //delete
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter((todo) => todo._id !== action.payload);
      })

      //update
      .addCase(updateTodo.fulfilled, (state, action) => {
        const index = state.todos.findIndex(
          (item) => item._id === action.payload._id
        );
        if (index !== -1) {
          state.todos[index] = action.payload;
        }
      });
  },
});

export default todoSlice.reducer;
