package com.study.board.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class BoardResponse {
    private final Long id;
    private final Long categoryId;
    private final String categoryName;
    private final String writer;
    private final String title;
    private final String content;
    private final int viewCount;
    private final String createdAtDisplay;
    private final String updatedAtDisplay;
}
