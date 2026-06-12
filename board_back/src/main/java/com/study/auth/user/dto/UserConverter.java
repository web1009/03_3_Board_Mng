package com.study.auth.user.dto;

import com.study.auth.user.domain.User;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface UserConverter {
    UserResponse toResponse(User user);
}
