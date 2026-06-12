package com.study.gallery.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class GalleryImageResponse {
    private final Long id;
    private final String originalName;
    private final String storedName;
    private final int sortOrder;
}
