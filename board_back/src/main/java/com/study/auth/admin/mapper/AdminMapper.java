package com.study.auth.admin.mapper;

import com.study.auth.admin.domain.Admin;
import org.apache.ibatis.annotations.Mapper;

import java.util.Optional;

@Mapper
public interface AdminMapper {
    Optional<Admin> findByUsername(String username);
    Optional<Admin> findById(Long id);
    int count();
    void insert(Admin admin);
}
