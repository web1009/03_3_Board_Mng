package com.study.comment.mapper;

import com.study.comment.domain.Comment;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;

import java.util.List;
import java.util.Optional;

@Mapper
public interface CommentMapper {
    List<Comment> findByBoard(@Param("boardType") String boardType, @Param("boardId") Long boardId);
    Optional<Comment> findById(Long id);
    String findPasswordById(Long id);
    void insert(Comment comment);
    void delete(Long id);
}
