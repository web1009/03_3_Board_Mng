package com.study.board.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class BoardSearchRequest {

    private String keyword;
    private Long categoryId;
    private String startDate;
    private String endDate;
    private int pageNum = 1;
    private int amount = 10;

    public int getSkip() {
        return (pageNum - 1) * amount;
    }
}
