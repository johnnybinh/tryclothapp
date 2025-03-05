package com.tapdoanmlt.backend.service;

import com.tapdoanmlt.backend.dto.request.AccountCreationRequest;
import com.tapdoanmlt.backend.dto.request.AccountUpdateRequest;
import com.tapdoanmlt.backend.dto.response.AccountResponse;
import com.tapdoanmlt.backend.entity.Account;
import com.tapdoanmlt.backend.exception.AppException;
import com.tapdoanmlt.backend.exception.ErrorCode;
import com.tapdoanmlt.backend.mapstruct.AccountMapper;
import com.tapdoanmlt.backend.repository.AccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AccountService {
    @Autowired
    private AccountRepository accountRepository;

    @Autowired
    private AccountMapper accountMapper;

    public AccountResponse createAccount(AccountCreationRequest request){
        if (accountRepository.existsByUsername(request.getUsername()))
            throw new AppException(ErrorCode.ACCOUNT_EXISTED);

        Account account = accountMapper.toAccount(request);
        PasswordEncoder passwordEncoder = new BCryptPasswordEncoder(10);
        account.setPassword(passwordEncoder.encode(request.getPassword()));

        return accountMapper.toAccountResponse(accountRepository.save(account));
    }

    public AccountResponse updateAccount(String accountId, AccountUpdateRequest request) {
        Account account = accountRepository.findById(accountId)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        accountMapper.updateAccount(account, request);

        return accountMapper.toAccountResponse(accountRepository.save(account));
    }

    public void deleteAccount(String accountId){
        accountRepository.deleteById(accountId);
    }

    public List<AccountResponse> getAllAccounts(){
        return accountRepository.findAll().stream()
                .map(accountMapper::toAccountResponse).toList();
    }

    public AccountResponse getAccount(String id){
        return accountMapper.toAccountResponse(accountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found")));
    }
}