package com.tapdoanmlt.backend.service;

import com.tapdoanmlt.backend.constant.PredefinedRole;
import com.tapdoanmlt.backend.dto.request.AccountCreationRequest;
import com.tapdoanmlt.backend.dto.request.AccountUpdateRequest;
import com.tapdoanmlt.backend.dto.response.AccountResponse;
import com.tapdoanmlt.backend.entity.Account;
import com.tapdoanmlt.backend.entity.Role;
import com.tapdoanmlt.backend.exception.AppException;
import com.tapdoanmlt.backend.exception.ErrorCode;
import com.tapdoanmlt.backend.mapstruct.AccountMapper;
import com.tapdoanmlt.backend.mapstruct.ProfileMapper;
import com.tapdoanmlt.backend.repository.AccountRepository;
import com.tapdoanmlt.backend.repository.RoleRepository;
import com.tapdoanmlt.backend.repository.httpclient.ProfileClient;
import lombok.AccessLevel;
import lombok.RequiredArgsConstructor;
import lombok.experimental.FieldDefaults;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.access.prepost.PostAuthorize;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashSet;
import java.util.List;

@Service
@RequiredArgsConstructor
@FieldDefaults(level = AccessLevel.PRIVATE, makeFinal = true)
@Slf4j
public class AccountService {

    AccountRepository accountRepository;
    PasswordEncoder passwordEncoder;
    RoleRepository roleRepository;
    AccountMapper accountMapper;
    ProfileMapper profileMapper;
    ProfileClient profileClient;

    public AccountResponse createAccount(AccountCreationRequest request){
        if (accountRepository.existsByUsername(request.getUsername())) throw new AppException(ErrorCode.ACCOUNT_EXISTED);
        if (accountRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new AppException(ErrorCode.ACCOUNT_EXISTED);
        }

        Account account = accountMapper.toAccount(request);
        account.setPassword(passwordEncoder.encode(request.getPassword()));

        HashSet<Role> roles = new HashSet<>();
        roleRepository.findById(PredefinedRole.USER_ROLE).ifPresent(roles::add);

        account.setRoles(roles);
        account = accountRepository.save(account);

        var profileRequest = profileMapper.toProfileCreationRequest(request);
        profileRequest.setUserId(account.getId());
        System.out.println(account.getId());
        profileClient.createProfile(profileRequest);

        return accountMapper.toAccountResponse(account);
    }

    public AccountResponse getMyInfo(){
        var context = SecurityContextHolder.getContext();
        var name = context.getAuthentication().getName();

        Account account = accountRepository.findByUsername(name)
                .orElseThrow(() -> new AppException(ErrorCode.ACCOUNT_NOT_EXISTED));

        return accountMapper.toAccountResponse(account);
    }

    public void resetPassword(String email, String newPassword) {
        if (newPassword == null || newPassword.isBlank()) {
            throw new IllegalArgumentException("rawPassword cannot be null or blank");
        }

        Account account = accountRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("Account not found"));

        account.setPassword(passwordEncoder.encode(newPassword));
        accountRepository.save(account);
    }

    public AccountResponse updateAccount(String accountId, AccountUpdateRequest request) {
        Account account = accountRepository.findById(accountId)
                .orElseThrow(() -> new AppException(ErrorCode.ACCOUNT_NOT_EXISTED));

        accountMapper.updateAccount(account, request);
        account.setPassword(passwordEncoder.encode(request.getPassword()));

        var roles = roleRepository.findAllById(request.getRoles());
        account.setRoles(new HashSet<>(roles));

        return accountMapper.toAccountResponse(accountRepository.save(account));
    }


    public void deleteAccount(String accountId){
        accountRepository.deleteById(accountId);
    }

    @PreAuthorize("hasRole('APPROVE_POST')")
    public List<AccountResponse> getAllAccounts(){
        log.info("In method get Accounts");
        return accountRepository.findAll().stream()
                .map(accountMapper::toAccountResponse).toList();
    }


    @PostAuthorize("returnObject.username == authentication.name")
    public AccountResponse getAccount(String id){
        return accountMapper.toAccountResponse(accountRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found")));
    }
}