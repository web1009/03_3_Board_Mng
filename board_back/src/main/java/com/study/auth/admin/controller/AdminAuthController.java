package com.study.auth.admin.controller;

import com.study.auth.admin.dto.AdminLoginRequest;
import com.study.auth.admin.dto.AdminResponse;
import com.study.auth.admin.service.AdminService;
import com.study.common.exception.BusinessException;
import com.study.common.exception.ErrorCode;
import com.study.common.response.ApiResponse;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpSession;
import javax.validation.Valid;

@RestController
@RequestMapping("/api/admin/auth")
@RequiredArgsConstructor
public class AdminAuthController {

    private static final String SESSION_ADMIN_ID = "ADMIN_ID";

    private final AdminService adminService;

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<AdminResponse>> login(@RequestBody @Valid AdminLoginRequest req,
                                                            HttpSession session) {
        AdminResponse admin = adminService.login(req);
        session.setAttribute(SESSION_ADMIN_ID, admin.getId());
        return ResponseEntity.ok(ApiResponse.ok(admin));
    }

    @PostMapping("/logout")
    public ResponseEntity<ApiResponse<Void>> logout(HttpSession session) {
        session.invalidate();
        return ResponseEntity.ok(ApiResponse.ok());
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<AdminResponse>> me(HttpSession session) {
        Long adminId = (Long) session.getAttribute(SESSION_ADMIN_ID);
        if (adminId == null) {
            throw new BusinessException(ErrorCode.UNAUTHORIZED);
        }
        return ResponseEntity.ok(ApiResponse.ok(adminService.getById(adminId)));
    }
}
