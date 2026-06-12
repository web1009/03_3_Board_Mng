package com.study.freeboard.mapper;

import com.study.freeboard.domain.FreeBoard;
import com.study.freeboard.dto.FreeBoardSearchRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Optional;

@Mapper
public interface FreeBoardMapper {
    List<FreeBoard> findAll(FreeBoardSearchRequest req);
    Optional<FreeBoard> findById(Long id);
    int count(FreeBoardSearchRequest req);
    String findPasswordById(Long id);
    void insert(FreeBoard board);
    void update(FreeBoard board);
    void delete(Long id);
    void incrementViewCount(Long id);
}
