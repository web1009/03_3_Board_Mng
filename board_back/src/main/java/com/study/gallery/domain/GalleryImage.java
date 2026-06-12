package com.study.gallery.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class GalleryImage {
    private Long id;
    private Long galleryId;
    private String originalName;
    private String storedName;
    private long fileSize;
    private int sortOrder;
}
