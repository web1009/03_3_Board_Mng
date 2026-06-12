package com.study.gallery.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

import java.util.List;

@Getter
@AllArgsConstructor
public class GalleryResponse {
    private final Long id;
    private final Long categoryId;
    private final String categoryName;
    private final String writer;
    private final String title;
    private final String content;
    private final int viewCount;
    private final String createdAt;
    private final List<GalleryImageResponse> images;
    private final GalleryImageResponse thumbnail;
}
