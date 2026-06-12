package com.study.notice.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class NoticeResponse {
    private final Long id;
    private final Long categoryId;
    private final String categoryName;
    private final String title;
    private final String content;
    private final String writer;
    private final String isPinned;
    private final int viewCount;
    private final String createdAt;
}
