package com.study.board.mapper;

import com.study.board.domain.Board;
import com.study.board.dto.BoardSearchRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Optional;

@Mapper
public interface BoardMapper {

    List<Board> findAll(BoardSearchRequest searchRequest);

    Optional<Board> findById(Long id);

    int count(BoardSearchRequest searchRequest);

    String findPasswordById(Long id);

    void insert(Board board);

    void update(Board board);

    void delete(Long id);

    void incrementViewCount(Long id);
}
