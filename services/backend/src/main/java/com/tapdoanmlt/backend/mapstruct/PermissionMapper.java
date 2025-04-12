package com.tapdoanmlt.backend.mapstruct;

import com.tapdoanmlt.backend.dto.request.PermissionRequest;
import com.tapdoanmlt.backend.dto.response.PermissionResponse;
import com.tapdoanmlt.backend.entity.Permission;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface PermissionMapper {
    Permission toPermission(PermissionRequest request);
    PermissionResponse toPermissionResponse(Permission permission);
}