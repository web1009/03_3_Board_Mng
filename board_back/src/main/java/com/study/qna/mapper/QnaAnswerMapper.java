package com.study.qna.mapper;

import com.study.qna.domain.QnaAnswer;
import org.apache.ibatis.annotations.Mapper;

@Mapper
public interface QnaAnswerMapper {
    QnaAnswer findByQnaId(Long qnaId);
    void insert(QnaAnswer answer);
    void deleteByQnaId(Long qnaId);
}
