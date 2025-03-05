package com.tapdoanmlt.backend.controller;

import com.tapdoanmlt.backend.dto.request.AccountCreationRequest;
import com.tapdoanmlt.backend.dto.request.AccountUpdateRequest;
import com.tapdoanmlt.backend.dto.response.ApiResponse;
import com.tapdoanmlt.backend.entity.Account;
import com.tapdoanmlt.backend.service.AccountService;
import jakarta.validation.Valid;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@RequestMapping("/accounts")
public class AccountController {
    AccountService accountService;

    @PostMapping("/register")
    ApiResponse<Account> createUser(@RequestBody @Valid AccountCreationRequest request) {
        ApiResponse<Account> apiResponse = new ApiResponse<>();

        apiResponse.setResult(accountService.createUser(request));

        return apiResponse;
    }

    @GetMapping("/login")
    List<Account> getAccounts() {
        return accountService.getAllAccounts();
    }

    @GetMapping("/{accountId}")
    Account getAccount(@PathVariable("accountId") String accountId) {
        return accountService.getAccount(accountId);
    }

    @PutMapping("/{accountId}")
    Account updateAccount(@PathVariable String accountId, @RequestBody AccountUpdateRequest request) {
        return accountService.updateAccount(accountId, request);
    }

    @DeleteMapping("/{accountId}")
    String deleteUser(@PathVariable String accountId) {
        accountService.deleteAccount(accountId);
        return "User has been deleted";
    }
}