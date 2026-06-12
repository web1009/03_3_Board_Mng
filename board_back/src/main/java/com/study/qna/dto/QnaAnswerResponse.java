package com.study.qna.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class QnaAnswerResponse {
    private final Long id;
    private final String content;
    private final String createdAt;
}
