package com.study.comment.domain;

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
public class Comment {
    private Long id;
    private String boardType;
    private Long boardId;
    private String writer;
    private String password;
    private String content;
    private LocalDateTime createdAt;

    public String getCreatedAtDisplay() {
        return DateTimeUtils.format(createdAt);
    }
}
