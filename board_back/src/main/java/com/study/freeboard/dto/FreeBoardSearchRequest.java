package com.study.freeboard.dto;

import com.study.common.dto.PageRequest;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class FreeBoardSearchRequest extends PageRequest {
    private Long categoryId;
}
