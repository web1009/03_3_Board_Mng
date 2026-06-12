package com.study.auth.admin.dto;

import com.study.auth.admin.domain.Admin;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AdminConverter {
    AdminResponse toResponse(Admin admin);
}
