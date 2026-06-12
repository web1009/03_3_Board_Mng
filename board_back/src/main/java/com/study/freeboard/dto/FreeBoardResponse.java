package com.study.freeboard.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class FreeBoardResponse {
    private final Long id;
    private final Long categoryId;
    private final String categoryName;
    private final String writer;
    private final String title;
    private final String content;
    private final int viewCount;
    private final int commentCount;
    private final String createdAt;
    private final List<FreeFileResponse> files;
}
