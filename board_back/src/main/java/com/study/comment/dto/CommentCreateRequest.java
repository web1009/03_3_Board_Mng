package com.study.comment.dto;

import com.study.validation.PasswordConfirmable;
import com.study.validation.PasswordMatch;
import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.*;

@PasswordMatch
@Getter
@Setter
public class CommentCreateRequest implements PasswordConfirmable {
    @NotBlank
    @Size(max = 10)
    private String writer;

    @NotBlank
    @Size(min = 4, max = 16)
    private String password;

    @NotBlank
    private String confirmPassword;

    @NotBlank
    @Size(max = 500)
    private String content;
}
