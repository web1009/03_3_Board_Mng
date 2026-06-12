package com.study.notice.dto;

import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import javax.validation.constraints.Size;

@Getter
@Setter
public class NoticeUpdateRequest {
    @NotNull
    private Long categoryId;

    @NotBlank
    @Size(max = 100)
    private String title;

    @NotBlank
    @Size(max = 4000)
    private String content;

    private String isPinned = "N";
}
