package com.study.gallery.domain;

import com.study.common.util.DateTimeUtils;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Getter
@Builder(toBuilder = true)
@NoArgsConstructor
@AllArgsConstructor
public class Gallery {
    private Long id;
    private Long categoryId;
    private String categoryName;
    private String writer;
    private String password;
    private String title;
    private String content;
    private int viewCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<GalleryImage> images;

    public String getCreatedAtDisplay() {
        return DateTimeUtils.format(createdAt);
    }

    public GalleryImage getThumbnail() {
        if (images == null || images.isEmpty()) return null;
        return images.stream()
                .filter(i -> i.getSortOrder() == 0)
                .findFirst()
                .orElse(images.get(0));
    }

    public Gallery withImages(List<GalleryImage> images) {
        return this.toBuilder().images(images).build();
    }
}
