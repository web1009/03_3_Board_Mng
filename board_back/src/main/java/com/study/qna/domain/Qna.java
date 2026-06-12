package com.study.qna.domain;

import com.study.common.util.DateTimeUtils;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Getter
@Builder(toBuilder = true)
@NoArgsConstructor
@AllArgsConstructor
public class Qna {
    private Long id;
    private String writer;
    private String password;
    private String title;
    private String content;
    private String isSecret;
    private String isAnswered;
    private int viewCount;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private QnaAnswer answer;

    public String getCreatedAtDisplay() {
        return DateTimeUtils.format(createdAt);
    }
}
