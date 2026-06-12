package com.study.qna.dto;

import com.study.validation.PasswordConfirmable;
import com.study.validation.PasswordMatch;
import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.*;

@PasswordMatch
@Getter
@Setter
public class QnaCreateRequest implements PasswordConfirmable {
    @NotBlank
    @Size(max = 10)
    private String writer;

    @NotBlank
    @Size(min = 4, max = 16)
    private String password;

    @NotBlank
    private String confirmPassword;

    @NotBlank
    @Size(min = 4, max = 100)
    private String title;

    @NotBlank
    @Size(min = 4, max = 4000)
    private String content;

    private String isSecret = "N";
}
