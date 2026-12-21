
import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { createExpense, updateExpense } from "./Service";
import "./ExpenseTracker.css";

function Home() {

    const navigate = useNavigate();
    const location = useLocation();

    const [expense, setExpense] = useState({
        amount: "",
        description: "",
        title: "",
        category: "",
        paymentMode: "",
        expenseDate: "",
        merchantName: "",
        location: ""
    });

    const [expenseId, setExpenseId] = useState(null);

    // Receive selected expense from ExpenseList page
    useEffect(() => {

        if (location.state?.expense) {

            const selectedExpense = location.state.expense;

            setExpenseId(selectedExpense.expenseId);

            setExpense({
                amount: selectedExpense.amount ?? "",
                description: selectedExpense.description ?? "",
                title: selectedExpense.title ?? "",
                category: selectedExpense.category ?? "",
                paymentMode: selectedExpense.paymentMode ?? "",
                expenseDate: selectedExpense.expenseDate ?? "",
                merchantName: selectedExpense.merchantName ?? "",
                location: selectedExpense.location ?? ""
            });
        }

    }, [location.state]);

    const handleChange = (e) => {

        setExpense({
            ...expense,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {

        setExpense({
            amount: "",
            description: "",
            title: "",
            category: "",
            paymentMode: "",
            expenseDate: "",
            merchantName: "",
            location: ""
        });

        setExpenseId(null);
    };

    const save = (e) => {

        e.preventDefault();

        if (expenseId === null) {

            // CREATE EXPENSE
            createExpense(expense)
                .then((response) => {

                    console.log("Expense created:", response.data);

                    alert("Expense added successfully!");

                    resetForm();

                    navigate("/get");
                })
                .catch((error) => {

                    console.log("Error creating expense:", error);
                    alert("Unable to add expense!");
                });

        } else {

            // UPDATE EXPENSE
            updateExpense(expenseId, expense)
                .then((response) => {

                    console.log("Expense updated:", response.data);

                    alert("Expense updated successfully!");

                    resetForm();

                    navigate("/get");
                })
                .catch((error) => {

                    console.log("Error updating expense:", error);
                    alert("Unable to update expense!");
                });
        }
    };

    return (

        <div className="expense-app">

            <div className="container">

                <h2 className="page-heading">
                    My Expense Tracker
                </h2>

                <div className="expense-card card p-4">

                    <h3 className="text-center mb-4">
                        {expenseId === null ? "Add New Expense" : "Update Expense"}
                    </h3>

                    <form onSubmit={save}>

                        <div className="row">

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Amount (₹)</label>

                                <input
                                    type="number"
                                    name="amount"
                                    value={expense.amount}
                                    className="form-control"
                                    placeholder="Enter amount"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Description</label>

                                <input
                                    type="text"
                                    name="description"
                                    value={expense.description}
                                    className="form-control"
                                    placeholder="Enter description"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Title</label>

                                <input
                                    type="text"
                                    name="title"
                                    value={expense.title}
                                    className="form-control"
                                    placeholder="Enter expense title"
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Category</label>

                                <input
                                    type="text"
                                    name="category"
                                    value={expense.category}
                                    className="form-control"
                                    placeholder="Food, Travel, Shopping..."
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Payment Mode</label>

                                <input
                                    type="text"
                                    name="paymentMode"
                                    value={expense.paymentMode}
                                    className="form-control"
                                    placeholder="Cash, UPI, Card..."
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Expense Date</label>

                                <input
                                    type="date"
                                    name="expenseDate"
                                    value={expense.expenseDate}
                                    className="form-control"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Merchant Name</label>

                                <input
                                    type="text"
                                    name="merchantName"
                                    value={expense.merchantName}
                                    className="form-control"
                                    placeholder="Enter merchant name"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-md-6 mb-3">
                                <label className="form-label">Location</label>

                                <input
                                    type="text"
                                    name="location"
                                    value={expense.location}
                                    className="form-control"
                                    placeholder="Enter location"
                                    onChange={handleChange}
                                />
                            </div>

                            <div className="col-12 mt-3">

                                <button
                                    type="submit"
                                    className="btn btn-purple w-100"
                                >
                                    {expenseId === null ? "Add Expense" : "Update Expense"}
                                </button>

                                {expenseId !== null && (

                                    <button
                                        type="button"
                                        className="btn btn-secondary w-100 mt-2"
                                        onClick={() => {
                                            resetForm();
                                            navigate("/");
                                        }}
                                    >
                                        Cancel Edit
                                    </button>

                                )}

                            </div>

                        </div>

                    </form>

                </div>

                <div className="text-center mt-4">

                    <button
                        className="btn btn-view w-50"
                        onClick={() => navigate("/get")}
                    >
                        View All Expenses
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Home;
