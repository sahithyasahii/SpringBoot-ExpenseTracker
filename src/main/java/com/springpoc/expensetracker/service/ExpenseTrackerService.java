package com.springpoc.expensetracker.service;

import com.springpoc.expensetracker.model.ExpenseTracker;
import java.util.List;

public interface ExpenseTrackerService {
	
	//create a expense
	public abstract ExpenseTracker createExpense(ExpenseTracker expenseTracker);
	
	//read all expenses
	public abstract List<ExpenseTracker> getAllExpenses();
	
	//read the expense by id
	public abstract ExpenseTracker getExpense(Long expenseId);
	
	//read the expense by category
	public abstract List<ExpenseTracker> getExpense(String category);//overloading
	//update expense
	public abstract ExpenseTracker updateExpense(ExpenseTracker expensetracker,Long expenseId);
	//delete expense;
	public abstract void deleteExpense(Long expenseId);

}
