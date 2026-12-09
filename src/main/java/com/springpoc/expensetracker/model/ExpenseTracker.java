package com.springpoc.expensetracker.model;
import java.math.BigDecimal;
import java.time.LocalDate;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;
@Entity
@Table(name="expensetracker")
@Setter
@Getter
//DTO-DATA TRANSFER OBJECT
public class ExpenseTracker {
	
	@Id //to create a primary key
	@GeneratedValue(strategy=GenerationType.IDENTITY)
	//to generated the value continuously
	Long expenseId;
	String title;
	String description;
	BigDecimal amount;
	String category;
	String paymentMode;
	LocalDate expenseDate;
	String merchantName;
	String location;
	
    
}
