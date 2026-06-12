package com.study.notice.dto;

import com.study.common.dto.PageRequest;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class NoticeSearchRequest extends PageRequest {
    private Long categoryId;
}
