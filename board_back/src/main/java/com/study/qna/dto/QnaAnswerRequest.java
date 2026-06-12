package com.study.qna.dto;

import lombok.Getter;
import lombok.Setter;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;

@Getter
@Setter
public class QnaAnswerRequest {
    @NotBlank
    @Size(max = 4000)
    private String content;
}
