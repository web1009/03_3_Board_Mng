package com.study.freeboard.dto;

import com.study.freeboard.domain.FreeBoard;
import com.study.freeboard.domain.FreeFile;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.NullValueMappingStrategy;

@Mapper(componentModel = "spring", nullValueIterableMappingStrategy = NullValueMappingStrategy.RETURN_DEFAULT)
public interface FreeBoardConverter {
    @Mapping(source = "createdAtDisplay", target = "createdAt")
    FreeBoardResponse toResponse(FreeBoard board);

    FreeFileResponse toFileResponse(FreeFile file);
}
