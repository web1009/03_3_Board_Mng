package com.study.notice.domain;

import com.study.common.util.DateTimeUtils;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Notice {
    private Long id;
    private Long categoryId;
    private String categoryName;
    private String title;
    private String content;
    private String writer;
    private String isPinned;
    private int viewCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public String getCreatedAtDisplay() {
        return DateTimeUtils.format(createdAt);
    }
}
