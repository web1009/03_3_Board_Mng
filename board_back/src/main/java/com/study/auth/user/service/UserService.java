package com.study.auth.user.service;

import com.study.auth.user.domain.User;
import com.study.auth.user.dto.TokenResponse;
import com.study.auth.user.dto.UserConverter;
import com.study.auth.user.dto.UserLoginRequest;
import com.study.auth.user.dto.UserRegisterRequest;
import com.study.auth.user.dto.UserResponse;
import com.study.auth.user.jwt.JwtProvider;
import com.study.auth.user.mapper.UserMapper;
import com.study.common.exception.BusinessException;
import com.study.common.exception.ErrorCode;
import com.study.common.security.PasswordManager;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class UserService {

    private final UserMapper userMapper;
    private final PasswordManager passwordManager;
    private final JwtProvider jwtProvider;
    private final UserConverter userConverter;

    @Transactional
    public TokenResponse register(UserRegisterRequest req) {
        if (!req.getPassword().equals(req.getConfirmPassword())) {
            throw new BusinessException(ErrorCode.INVALID_PARAMETER);
        }
        if (userMapper.existsByUsername(req.getUsername())) {
            throw new BusinessException(ErrorCode.DUPLICATE_USERNAME);
        }
        if (userMapper.existsByNickname(req.getNickname())) {
            throw new BusinessException(ErrorCode.DUPLICATE_NICKNAME);
        }
        User user = User.builder()
                .username(req.getUsername())
                .password(passwordManager.encode(req.getPassword()))
                .nickname(req.getNickname())
                .build();
        userMapper.insert(user);
        String token = jwtProvider.generate(user.getId(), user.getUsername());
        return new TokenResponse(token, userConverter.toResponse(user));
    }

    public TokenResponse login(UserLoginRequest req) {
        User user = userMapper.findByUsername(req.getUsername())
                .orElseThrow(() -> new BusinessException(ErrorCode.INVALID_CREDENTIALS));
        try {
            passwordManager.verify(req.getPassword(), user.getPassword());
        } catch (Exception e) {
            throw new BusinessException(ErrorCode.INVALID_CREDENTIALS);
        }
        String token = jwtProvider.generate(user.getId(), user.getUsername());
        return new TokenResponse(token, userConverter.toResponse(user));
    }

    public UserResponse getById(Long id) {
        return userMapper.findById(id)
                .map(userConverter::toResponse)
                .orElseThrow(() -> new BusinessException(ErrorCode.UNAUTHORIZED));
    }
}
