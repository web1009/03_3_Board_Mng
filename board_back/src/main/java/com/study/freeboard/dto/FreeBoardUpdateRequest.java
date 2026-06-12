package com.study.freeboard.dto;

import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;

@Getter
@Setter
public class FreeBoardUpdateRequest {
    @NotNull
    private Long categoryId;

    @NotBlank
    private String password;

    @NotBlank
    @Size(min = 4, max = 100)
    private String title;

    @NotBlank
    @Size(min = 4, max = 4000)
    private String content;
}
