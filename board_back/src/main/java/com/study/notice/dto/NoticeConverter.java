package com.study.notice.dto;

import com.study.notice.domain.Notice;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface NoticeConverter {
    @Mapping(source = "createdAtDisplay", target = "createdAt")
    NoticeResponse toResponse(Notice notice);
}
