package com.study.qna.dto;

import com.study.qna.domain.Qna;
import com.study.qna.domain.QnaAnswer;
import javax.annotation.processing.Generated;
import org.springframework.stereotype.Component;

@Generated(
    value = "org.mapstruct.ap.MappingProcessor",
    date = "2026-06-12T14:08:40+0900",
    comments = "version: 1.5.5.Final, compiler: IncrementalProcessingEnvironment from gradle-language-java-8.14.3.jar, environment: Java 17.0.18 (Eclipse Adoptium)"
)
@Component
public class QnaConverterImpl implements QnaConverter {

    @Override
    public QnaResponse toResponse(Qna qna) {
        if ( qna == null ) {
            return null;
        }

        String createdAt = null;
        Long id = null;
        String writer = null;
        String title = null;
        String content = null;
        String isSecret = null;
        String isAnswered = null;
        int viewCount = 0;
        QnaAnswerResponse answer = null;

        createdAt = qna.getCreatedAtDisplay();
        id = qna.getId();
        writer = qna.getWriter();
        title = qna.getTitle();
        content = qna.getContent();
        isSecret = qna.getIsSecret();
        isAnswered = qna.getIsAnswered();
        viewCount = qna.getViewCount();
        answer = toAnswerResponse( qna.getAnswer() );

        QnaResponse qnaResponse = new QnaResponse( id, writer, title, content, isSecret, isAnswered, viewCount, createdAt, answer );

        return qnaResponse;
    }

    @Override
    public QnaAnswerResponse toAnswerResponse(QnaAnswer answer) {
        if ( answer == null ) {
            return null;
        }

        String createdAt = null;
        Long id = null;
        String content = null;

        createdAt = answer.getCreatedAtDisplay();
        id = answer.getId();
        content = answer.getContent();

        QnaAnswerResponse qnaAnswerResponse = new QnaAnswerResponse( id, content, createdAt );

        return qnaAnswerResponse;
    }
}
