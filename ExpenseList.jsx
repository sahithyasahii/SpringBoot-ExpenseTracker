
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { getAllExpenses, deleteExpense } from "./Service";
import "./ExpenseTracker.css";

function ExpenseList() {

    const navigate = useNavigate();

    const [expenses, setExpenses] = useState([]);

    const loadExpenses = () => {

        getAllExpenses()
            .then((response) => {
                setExpenses(response.data);
            })
            .catch((error) => {
                console.log("Error fetching expenses:", error);
            });
    };

    useEffect(() => {
        loadExpenses();
    }, []);

    const handleDelete = (expenseId) => {

        if (!window.confirm("Are you sure you want to delete this expense?")) {
            return;
        }

        deleteExpense(expenseId)
            .then((response) => {

                console.log(response.data);

                setExpenses((previousExpenses) =>
                    previousExpenses.filter(
                        (expense) => expense.expenseId !== expenseId
                    )
                );

                alert("Expense deleted successfully!");
            })
            .catch((error) => {
                console.log("Error deleting expense:", error);
                alert("Unable to delete expense!");
            });
    };

    const handleEdit = (expense) => {

        navigate("/", {
            state: { expense }
        });
    };

    return (

        <div className="expense-app">

            <div className="container-fluid px-4">

                <h2 className="page-heading">
                    All Expenses
                </h2>

                <div className="d-flex justify-content-between align-items-center mb-4">

                    <button
                        className="btn btn-purple"
                        onClick={() => navigate("/")}
                    >
                        + Add New Expense
                    </button>

                    <h5 className="text-secondary">
                        Total Records: {expenses.length}
                    </h5>

                </div>

                <div className="expense-table-card">

                    <div className="table-responsive">

                        <table className="table table-bordered expense-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Title</th>
                                    <th>Amount</th>
                                    <th>Description</th>
                                    <th>Category</th>
                                    <th>Payment Mode</th>
                                    <th>Date</th>
                                    <th>Merchant</th>
                                    <th>Location</th>
                                    <th>Action</th>
                                </tr>
                            </thead>

                            <tbody>

                                {expenses.length === 0 ? (

                                    <tr>
                                        <td colSpan="10" className="text-center p-4">
                                            No expenses found. Add your first expense!
                                        </td>
                                    </tr>

                                ) : (

                                    expenses.map((expense) => (

                                        <tr key={expense.expenseId}>

                                            <td>{expense.expenseId}</td>
                                            <td>{expense.title}</td>
                                            <td>₹{expense.amount}</td>
                                            <td>{expense.description}</td>
                                            <td>{expense.category}</td>
                                            <td>{expense.paymentMode}</td>
                                            <td>{expense.expenseDate}</td>
                                            <td>{expense.merchantName}</td>
                                            <td>{expense.location}</td>

                                            <td>

                                                <button
                                                    className="btn btn-edit btn-sm me-2 mb-1"
                                                    onClick={() => handleEdit(expense)}
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    className="btn btn-delete btn-sm mb-1"
                                                    onClick={() => handleDelete(expense.expenseId)}
                                                >
                                                    Delete
                                                </button>

                                            </td>

                                        </tr>

                                    ))

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ExpenseList;
