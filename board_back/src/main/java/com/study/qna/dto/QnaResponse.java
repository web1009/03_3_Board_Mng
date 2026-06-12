package com.study.qna.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class QnaResponse {
    private final Long id;
    private final String writer;
    private final String title;
    private final String content;
    private final String isSecret;
    private final String isAnswered;
    private final int viewCount;
    private final String createdAt;
    private final QnaAnswerResponse answer;
}
