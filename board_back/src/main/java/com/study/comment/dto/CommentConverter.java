package com.study.comment.dto;

import com.study.comment.domain.Comment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface CommentConverter {
    @Mapping(source = "createdAtDisplay", target = "createdAt")
    CommentResponse toResponse(Comment comment);
}
