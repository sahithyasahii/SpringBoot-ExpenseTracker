package com.springpoc.expensetracker.service;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;

import com.springpoc.expensetracker.model.ExpenseTracker;
import com.springpoc.expensetracker.repo.ExpenseTrackerRepo;


@Service
public class ExpenseTrackerServiceImpl implements ExpenseTrackerService {
@Autowired
ExpenseTrackerRepo expenseTrackerRepo;

	@Override
	public ExpenseTracker createExpense(ExpenseTracker expenseTracker) {
		// TODO Auto-generated method stub
		return expenseTrackerRepo.save(expenseTracker);//insertion
	}
//to give data to dataabse we need to give that to jparepos
	//so for that we need  use @autowired which created by spring container
	//an object then that saves the given data 

	@Override
	public List<ExpenseTracker> getAllExpenses() {
		// TODO Auto-generated method stub
		return expenseTrackerRepo.findAll();//reading all rows
	}
	
	@Override
	public ExpenseTracker getExpense(Long expenseId) {
		// TODO Auto-generated method stub
		return expenseTrackerRepo.findById(expenseId).get();
	}

	@Override
	public List<ExpenseTracker> getExpense(String category) {
		return expenseTrackerRepo.findByCategory(category);
	}

	@Override
	public ExpenseTracker updateExpense(ExpenseTracker expenseTracker, Long expenseId) {
		ExpenseTracker dbExpenseTracker =getExpense(expenseId);
		 dbExpenseTracker.setAmount(expenseTracker.getAmount());
		 dbExpenseTracker.setCategory(expenseTracker.getCategory());
		 dbExpenseTracker.setDescription(expenseTracker.getDescription());
		 dbExpenseTracker.setExpenseDate(expenseTracker.getExpenseDate());
		 dbExpenseTracker.setLocation(expenseTracker.getLocation());
			dbExpenseTracker.setMerchantName(expenseTracker.getMerchantName());
			dbExpenseTracker.setPaymentMode(expenseTracker.getPaymentMode());
			dbExpenseTracker.setTitle(expenseTracker.getTitle());

			return expenseTrackerRepo.save(dbExpenseTracker);
		
	}

	@Override
	public void deleteExpense(Long expenseId) {
		expenseTrackerRepo.deleteById(expenseId);
		// TODO Auto-generated method stub
		
	}

	
	
}
