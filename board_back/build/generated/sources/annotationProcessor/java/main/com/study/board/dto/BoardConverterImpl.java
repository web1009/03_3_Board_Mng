package com.study.board.dto;

import com.study.board.domain.Board;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-12T14:08:40+0900",
    comments = "version: 1.5.5.Final, compiler: IncrementalProcessingEnvironment from gradle-language-java-8.14.3.jar, environment: Java 17.0.18 (Eclipse Adoptium)"
)
@Component
public class BoardConverterImpl implements BoardConverter {

    @Override
    public BoardResponse toResponse(Board board) {
        if ( board == null ) {
            return null;
        }

        Long id = null;
        Long categoryId = null;
        String categoryName = null;
        String writer = null;
        String title = null;
        String content = null;
        int viewCount = 0;
        String createdAtDisplay = null;
        String updatedAtDisplay = null;

        id = board.getId();
        categoryId = board.getCategoryId();
        categoryName = board.getCategoryName();
        writer = board.getWriter();
        title = board.getTitle();
        content = board.getContent();
        viewCount = board.getViewCount();
        createdAtDisplay = board.getCreatedAtDisplay();
        updatedAtDisplay = board.getUpdatedAtDisplay();

        BoardResponse boardResponse = new BoardResponse( id, categoryId, categoryName, writer, title, content, viewCount, createdAtDisplay, updatedAtDisplay );

        return boardResponse;
    }
}
