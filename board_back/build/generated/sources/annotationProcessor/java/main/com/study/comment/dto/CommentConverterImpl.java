package com.study.comment.dto;

import com.study.comment.domain.Comment;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-12T14:08:40+0900",
    comments = "version: 1.5.5.Final, compiler: IncrementalProcessingEnvironment from gradle-language-java-8.14.3.jar, environment: Java 17.0.18 (Eclipse Adoptium)"
)
@Component
public class CommentConverterImpl implements CommentConverter {

    @Override
    public CommentResponse toResponse(Comment comment) {
        if ( comment == null ) {
            return null;
        }

        String createdAt = null;
        Long id = null;
        String writer = null;
        String content = null;

        createdAt = comment.getCreatedAtDisplay();
        id = comment.getId();
        writer = comment.getWriter();
        content = comment.getContent();

        CommentResponse commentResponse = new CommentResponse( id, writer, content, createdAt );

        return commentResponse;
    }
}
