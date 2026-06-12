package com.study.auth.user.controller;

import com.study.auth.user.dto.TokenResponse;
import com.study.auth.user.dto.UserLoginRequest;
import com.study.auth.user.dto.UserRegisterRequest;
import com.study.auth.user.dto.UserResponse;
import com.study.auth.user.jwt.JwtProvider;
import com.study.auth.user.service.UserService;
import com.study.common.exception.BusinessException;
import com.study.common.exception.ErrorCode;
import com.study.common.response.ApiResponse;
import io.jsonwebtoken.Claims;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class UserAuthController {

    private final UserService userService;
    private final JwtProvider jwtProvider;

    @PostMapping("/register")
    public ResponseEntity<ApiResponse<TokenResponse>> register(@RequestBody @Valid UserRegisterRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(userService.register(req)));
    }

    @PostMapping("/login")
    public ResponseEntity<ApiResponse<TokenResponse>> login(@RequestBody @Valid UserLoginRequest req) {
        return ResponseEntity.ok(ApiResponse.ok(userService.login(req)));
    }

    @GetMapping("/me")
    public ResponseEntity<ApiResponse<UserResponse>> me(
            @RequestHeader(value = "Authorization", required = false) String authorization) {
        if (authorization == null || !authorization.startsWith("Bearer ")) {
            throw new BusinessException(ErrorCode.UNAUTHORIZED);
        }
        String token = authorization.substring(7);
        if (!jwtProvider.isValid(token)) {
            throw new BusinessException(ErrorCode.UNAUTHORIZED);
        }
        Claims claims = jwtProvider.parse(token);
        Long userId = Long.parseLong(claims.getSubject());
        return ResponseEntity.ok(ApiResponse.ok(userService.getById(userId)));
    }
}
