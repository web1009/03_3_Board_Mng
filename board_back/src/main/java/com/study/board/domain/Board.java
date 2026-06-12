package com.study.board.domain;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

@Getter
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Board {

    private Long id;
    private Long categoryId;
    private String categoryName;
    private String writer;
    private String password;
    private String title;
    private String content;
    private int viewCount;
    private LocalDateTime createdAt;
    private LocalDateTime updateAt;

    private static final DateTimeFormatter FMT = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    public String getCreatedAtDisplay() {
        return createdAt != null ? createdAt.format(FMT) : "";
    }

    public String getUpdatedAtDisplay() {
        return updateAt != null ? updateAt.format(FMT) : "-";
    }
}
