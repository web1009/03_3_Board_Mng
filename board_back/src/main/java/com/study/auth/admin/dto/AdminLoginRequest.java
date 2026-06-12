package com.study.auth.admin.dto;

import lombok.Getter;

import javax.validation.constraints.NotBlank;

@Getter
public class AdminLoginRequest {
    @NotBlank(message = "아이디를 입력하세요.")
    private String username;

    @NotBlank(message = "비밀번호를 입력하세요.")
    private String password;
}
