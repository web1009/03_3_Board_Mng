package com.study.freeboard.dto;

import com.study.freeboard.domain.FreeBoard;
import com.study.freeboard.domain.FreeFile;
import java.util.ArrayList;
import java.util.List;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-12T14:08:40+0900",
    comments = "version: 1.5.5.Final, compiler: IncrementalProcessingEnvironment from gradle-language-java-8.14.3.jar, environment: Java 17.0.18 (Eclipse Adoptium)"
)
@Component
public class FreeBoardConverterImpl implements FreeBoardConverter {

    @Override
    public FreeBoardResponse toResponse(FreeBoard board) {
        if ( board == null ) {
            return null;
        }

        String createdAt = null;
        List<FreeFileResponse> files = null;
        Long id = null;
        Long categoryId = null;
        String categoryName = null;
        String writer = null;
        String title = null;
        String content = null;
        int viewCount = 0;
        int commentCount = 0;

        createdAt = board.getCreatedAtDisplay();
        files = freeFileListToFreeFileResponseList( board.getFiles() );
        id = board.getId();
        categoryId = board.getCategoryId();
        categoryName = board.getCategoryName();
        writer = board.getWriter();
        title = board.getTitle();
        content = board.getContent();
        viewCount = board.getViewCount();
        commentCount = board.getCommentCount();

        FreeBoardResponse freeBoardResponse = new FreeBoardResponse( id, categoryId, categoryName, writer, title, content, viewCount, commentCount, createdAt, files );

        return freeBoardResponse;
    }

    @Override
    public FreeFileResponse toFileResponse(FreeFile file) {
        if ( file == null ) {
            return null;
        }

        Long id = null;
        String originalName = null;
        String storedName = null;
        long fileSize = 0L;

        id = file.getId();
        originalName = file.getOriginalName();
        storedName = file.getStoredName();
        fileSize = file.getFileSize();

        FreeFileResponse freeFileResponse = new FreeFileResponse( id, originalName, storedName, fileSize );

        return freeFileResponse;
    }

    protected List<FreeFileResponse> freeFileListToFreeFileResponseList(List<FreeFile> list) {
        if ( list == null ) {
            return new ArrayList<FreeFileResponse>();
        }

        List<FreeFileResponse> list1 = new ArrayList<FreeFileResponse>( list.size() );
        for ( FreeFile freeFile : list ) {
            list1.add( toFileResponse( freeFile ) );
        }

        return list1;
    }
}
