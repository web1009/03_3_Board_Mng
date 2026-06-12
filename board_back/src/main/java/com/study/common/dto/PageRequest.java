package com.study.common.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public abstract class PageRequest {
    private String keyword;
    private String startDate;
    private String endDate;
    private int pageNum = 1;
    private int amount  = 10;

    public int getSkip() {
        return (pageNum - 1) * amount;
    }
}
