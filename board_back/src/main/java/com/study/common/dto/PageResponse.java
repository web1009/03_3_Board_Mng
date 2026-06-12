package com.study.common.dto;

import lombok.Getter;

import java.util.List;

@Getter
public class PageResponse<T> {
    private final List<T> content;
    private final int totalCount;

    private PageResponse(List<T> content, int totalCount) {
        this.content    = content;
        this.totalCount = totalCount;
    }

    public static <T> PageResponse<T> of(List<T> content, int totalCount) {
        return new PageResponse<>(content, totalCount);
    }
}
