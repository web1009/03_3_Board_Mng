package com.study.board.dto;

import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;

@Getter
@Setter
public class BoardUpdateRequest {

    @NotBlank(message = "비밀번호를 입력해주세요.")
    private String password;

    @NotNull(message = "카테고리를 선택해주세요.")
    private Long categoryId;

    @NotBlank(message = "제목을 입력해주세요.")
    @Size(min = 4, max = 100, message = "제목은 4~100자로 입력하세요.")
    private String title;

    @NotBlank(message = "내용을 입력해주세요.")
    @Size(min = 4, max = 2000, message = "내용은 4~2000자로 입력하세요.")
    private String content;
}
