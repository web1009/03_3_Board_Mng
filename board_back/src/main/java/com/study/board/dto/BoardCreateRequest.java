package com.study.board.dto;

import com.study.validation.PasswordConfirmable;
import com.study.validation.PasswordMatch;
import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Pattern;
import javax.validation.constraints.Size;

@PasswordMatch
@Getter
@Setter
public class BoardCreateRequest implements PasswordConfirmable {

    @NotNull(message = "카테고리를 선택해주세요.")
    private Long categoryId;

    @NotBlank(message = "작성자를 입력해주세요.")
    @Size(max = 10, message = "작성자는 10자 이하로 입력하세요.")
    private String writer;

    @NotBlank(message = "비밀번호를 입력해주세요.")
    @Size(min = 4, max = 16, message = "비밀번호는 4~16자로 입력하세요.")
    @Pattern(
        regexp = "^(?=.*[a-zA-Z])(?=.*[0-9])(?=.*[!@#$%^&*()_+\\-=]).+$",
        message = "비밀번호는 영문, 숫자, 특수문자를 포함해야 합니다."
    )
    private String password;

    @NotBlank(message = "비밀번호 확인을 입력해주세요.")
    private String confirmPassword;

    @NotBlank(message = "제목을 입력해주세요.")
    @Size(min = 4, max = 100, message = "제목은 4~100자로 입력하세요.")
    private String title;

    @NotBlank(message = "내용을 입력해주세요.")
    @Size(min = 4, max = 2000, message = "내용은 4~2000자로 입력하세요.")
    private String content;
}
