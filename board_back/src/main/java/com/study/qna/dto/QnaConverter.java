package com.study.qna.dto;

import com.study.qna.domain.Qna;
import com.study.qna.domain.QnaAnswer;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface QnaConverter {
    @Mapping(source = "createdAtDisplay", target = "createdAt")
    QnaResponse toResponse(Qna qna);

    @Mapping(source = "createdAtDisplay", target = "createdAt")
    QnaAnswerResponse toAnswerResponse(QnaAnswer answer);
}
