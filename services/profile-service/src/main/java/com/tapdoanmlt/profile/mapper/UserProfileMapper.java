package com.tapdoanmlt.profile.mapper;

import org.mapstruct.Mapper;

import com.tapdoanmlt.profile.dto.request.ProfileCreationRequest;
import com.tapdoanmlt.profile.dto.response.UserProfileResponse;
import com.tapdoanmlt.profile.entity.UserProfile;

@Mapper(componentModel = "spring")
public interface UserProfileMapper {
    UserProfile toUserProfile(ProfileCreationRequest request);

    UserProfileResponse toUserProfileReponse(UserProfile entity);
}
