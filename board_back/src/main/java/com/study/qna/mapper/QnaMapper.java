package com.study.qna.mapper;

import com.study.qna.domain.Qna;
import com.study.qna.dto.QnaSearchRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Optional;

@Mapper
public interface QnaMapper {
    List<Qna> findAll(QnaSearchRequest req);
    Optional<Qna> findById(Long id);
    int count(QnaSearchRequest req);
    String findPasswordById(Long id);
    void insert(Qna qna);
    void update(Qna qna);
    void delete(Long id);
    void incrementViewCount(Long id);
    void markAnswered(Long id);
}
