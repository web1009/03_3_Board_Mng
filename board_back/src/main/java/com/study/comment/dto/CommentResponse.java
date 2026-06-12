package com.study.comment.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class CommentResponse {
    private final Long id;
    private final String writer;
    private final String content;
    private final String createdAt;
}
