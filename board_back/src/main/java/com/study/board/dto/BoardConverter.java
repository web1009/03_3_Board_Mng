package com.study.board.dto;

import com.study.board.domain.Board;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface BoardConverter {
    BoardResponse toResponse(Board board);
}
