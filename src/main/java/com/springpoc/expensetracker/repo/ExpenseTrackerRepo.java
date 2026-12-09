package com.springpoc.expensetracker.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.springpoc.expensetracker.model.ExpenseTracker;
@Repository
public interface ExpenseTrackerRepo  extends JpaRepository<ExpenseTracker,Long>{

	public abstract List<ExpenseTracker> findByCategory(String category);
}
//JPA repository will do the crud operations those
//we need to write in this repo interface
//what to do will be done by interface
//how to so is by hibernate internally using the 
//dependencies we specified or added