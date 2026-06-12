package com.study.auth.admin.service;

import com.study.auth.admin.domain.Admin;
import com.study.auth.admin.dto.AdminConverter;
import com.study.auth.admin.dto.AdminLoginRequest;
import com.study.auth.admin.dto.AdminResponse;
import com.study.auth.admin.mapper.AdminMapper;
import com.study.common.exception.BusinessException;
import com.study.common.exception.ErrorCode;
import com.study.common.security.PasswordManager;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

@Slf4j
@Service
@RequiredArgsConstructor
public class AdminService {

    private final AdminMapper adminMapper;
    private final PasswordManager passwordManager;
    private final AdminConverter adminConverter;

    public AdminResponse login(AdminLoginRequest req) {
        Admin admin = adminMapper.findByUsername(req.getUsername())
                .orElseThrow(() -> new BusinessException(ErrorCode.INVALID_CREDENTIALS));
        try {
            passwordManager.verify(req.getPassword(), admin.getPassword());
        } catch (Exception e) {
            throw new BusinessException(ErrorCode.INVALID_CREDENTIALS);
        }
        return adminConverter.toResponse(admin);
    }

    public AdminResponse getById(Long id) {
        return adminMapper.findById(id)
                .map(adminConverter::toResponse)
                .orElseThrow(() -> new BusinessException(ErrorCode.UNAUTHORIZED));
    }

    public void createDefaultIfEmpty() {
        if (adminMapper.count() == 0) {
            Admin admin = Admin.builder()
                    .username("admin")
                    .password(passwordManager.encode("admin1234"))
                    .build();
            adminMapper.insert(admin);
            log.info("기본 관리자 계정 생성 완료: admin / admin1234");
        }
    }
}
