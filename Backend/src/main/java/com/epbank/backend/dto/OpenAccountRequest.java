package com.epbank.backend.dto;

import com.epbank.backend.model.AccountType;

public class OpenAccountRequest {
    private AccountType accountType;
    
    public AccountType getAccountType(){
        return accountType;
    }
    public void setAccountType(AccountType accountType){
        this.accountType = accountType;
    }
}
