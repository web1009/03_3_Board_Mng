package com.study.qna.domain;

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
public class QnaAnswer {
    private Long id;
    private Long qnaId;
    private String content;
    private LocalDateTime createdAt;

    public String getCreatedAtDisplay() {
        return DateTimeUtils.format(createdAt);
    }
}
