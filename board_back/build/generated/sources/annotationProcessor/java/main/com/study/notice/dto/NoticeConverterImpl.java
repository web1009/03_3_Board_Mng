package com.study.notice.dto;

import com.study.notice.domain.Notice;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-12T14:08:40+0900",
    comments = "version: 1.5.5.Final, compiler: IncrementalProcessingEnvironment from gradle-language-java-8.14.3.jar, environment: Java 17.0.18 (Eclipse Adoptium)"
)
@Component
public class NoticeConverterImpl implements NoticeConverter {

    @Override
    public NoticeResponse toResponse(Notice notice) {
        if ( notice == null ) {
            return null;
        }

        String createdAt = null;
        Long id = null;
        Long categoryId = null;
        String categoryName = null;
        String title = null;
        String content = null;
        String writer = null;
        String isPinned = null;
        int viewCount = 0;

        createdAt = notice.getCreatedAtDisplay();
        id = notice.getId();
        categoryId = notice.getCategoryId();
        categoryName = notice.getCategoryName();
        title = notice.getTitle();
        content = notice.getContent();
        writer = notice.getWriter();
        isPinned = notice.getIsPinned();
        viewCount = notice.getViewCount();

        NoticeResponse noticeResponse = new NoticeResponse( id, categoryId, categoryName, title, content, writer, isPinned, viewCount, createdAt );

        return noticeResponse;
    }
}
