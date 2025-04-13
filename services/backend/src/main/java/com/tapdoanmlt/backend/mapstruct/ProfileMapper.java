package com.tapdoanmlt.backend.mapstruct;

import com.tapdoanmlt.backend.dto.request.AccountCreationRequest;
import com.tapdoanmlt.backend.dto.request.ProfileCreationRequest;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface ProfileMapper {
    ProfileCreationRequest toProfileCreationRequest(AccountCreationRequest request);
}
