package com.springpoc.expensetracker.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.springpoc.expensetracker.model.ExpenseTracker;
import com.springpoc.expensetracker.service.ExpenseTrackerService;
@RestController
@RequestMapping("/expense")
//create mapping
//http://localhost:9999/expense/getExpenses
public class ExpenseContorller {
@Autowired
ExpenseTrackerService expenseTrackerService;

@GetMapping("/getExpenses")
List<ExpenseTracker> getAllExpenses() {
	return expenseTrackerService.getAllExpenses();
	
}
//http://localhost:9999/expense/getExpense/5
@GetMapping("/getExpense/{expenseId}")
	ExpenseTracker getExpense(@PathVariable Long expenseId) {
		return expenseTrackerService.getExpense(expenseId);
	}
	
	
@GetMapping("/getExpense/cat/{category}")
List<ExpenseTracker> getExpense(@PathVariable String category) {
	return expenseTrackerService.getExpense(category);
}

@DeleteMapping("/delete/{expenseId}")
 String deleteExpense(@PathVariable Long expenseId){
	expenseTrackerService.deleteExpense(expenseId);
	return "expense with ID"+ expenseId +"Deleted successfully";
}

@PutMapping("/update/{expenseId}")
ExpenseTracker updateExpense(@PathVariable Long expenseId,@RequestBody ExpenseTracker expenseTracker){
	return expenseTrackerService.updateExpense(expenseTracker, expenseId);
}

@GetMapping("/hello")
String Hello() {
	return "Sprinboot";
}

@PostMapping("/create")
	 ExpenseTracker createExpense( @RequestBody ExpenseTracker expenseTracker) {
		 return expenseTrackerService.createExpense(expenseTracker);
	 }
	 }

