package com.tapdoanmlt.backend.mapstruct;

import com.tapdoanmlt.backend.dto.request.RoleRequest;
import com.tapdoanmlt.backend.dto.response.RoleResponse;
import com.tapdoanmlt.backend.entity.Role;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface RoleMapper {
    @Mapping(target = "permissions", ignore = true)
    Role toRole(RoleRequest request);

    RoleResponse toRoleResponse(Role role);
}