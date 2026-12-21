import axios from "axios";

export const createExpense= (expense) => {
   axios.post("http://localhost:9999/expense/create",expense);
};
export const getAllExpenses = () => {
    return axios.get("http://localhost:9999/expense/getExpenses");
};
export const deleteExpense = (expenseId) => {
    return axios.delete(`http://localhost:9999/expense/delete/${expenseId}`);
};

export const updateExpense = (expenseId, expense) => {
    return axios.put(`http://localhost:9999/expense/update/${expenseId}`, expense);
};