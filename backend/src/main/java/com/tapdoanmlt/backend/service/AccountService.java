package com.tapdoanmlt.backend.service;

import com.tapdoanmlt.backend.dto.request.AccountCreationRequest;
import com.tapdoanmlt.backend.dto.request.AccountUpdateRequest;
import com.tapdoanmlt.backend.entity.Account;
import com.tapdoanmlt.backend.exception.AppException;
import com.tapdoanmlt.backend.exception.ErrorCode;
import com.tapdoanmlt.backend.repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AccountService {
    @Autowired
    private AccountRepository accountRepository;

    public Account createUser(AccountCreationRequest request){
        Account account = new Account();

        if (accountRepository.existsByUsername(request.getUsername()))
            throw new AppException(ErrorCode.USER_EXISTED);

        account.setUsername(request.getUsername());
        account.setPassword(request.getPassword());
        account.setFirstName(request.getFirstName());
        account.setLastName(request.getLastName());
        account.setEmail(request.getEmail());

        return accountRepository.save(account);
    }

    public Account updateAccount(String accountId, AccountUpdateRequest request) {
        Account account = getAccount(accountId);

        account.setPassword(request.getPassword());
        account.setFirstName(request.getFirstName());
        account.setLastName(request.getLastName());
        account.setEmail(request.getEmail());

        return accountRepository.save(account);
    }

    public void deleteAccount(String accountId){
        accountRepository.deleteById(accountId);
    }

    public List<Account> getAllAccounts(){
        return accountRepository.findAll();
    }

    public Account getAccount(String id){
        return accountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
}