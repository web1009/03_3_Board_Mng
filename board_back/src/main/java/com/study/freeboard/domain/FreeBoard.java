package com.study.freeboard.domain;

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
public class FreeBoard {
    private Long id;
    private Long categoryId;
    private String categoryName;
    private String writer;
    private String password;
    private String title;
    private String content;
    private int viewCount;
    private int commentCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<FreeFile> files;

    public String getCreatedAtDisplay() {
        return DateTimeUtils.format(createdAt);
    }
}
