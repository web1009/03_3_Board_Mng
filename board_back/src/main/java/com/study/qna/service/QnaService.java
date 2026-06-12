package com.study.qna.service;

import com.study.common.dto.PageResponse;
import com.study.common.exception.BoardNotFoundException;
import com.study.common.exception.BusinessException;
import com.study.common.exception.ErrorCode;
import com.study.common.security.PasswordManager;
import com.study.qna.domain.Qna;
import com.study.qna.domain.QnaAnswer;
import com.study.qna.dto.*;
import com.study.qna.mapper.QnaAnswerMapper;
import com.study.qna.mapper.QnaMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class QnaService {

    private final QnaMapper qnaMapper;
    private final QnaAnswerMapper qnaAnswerMapper;
    private final PasswordManager passwordManager;
    private final QnaConverter qnaConverter;

    @Transactional(readOnly = true)
    public PageResponse<QnaResponse> getList(QnaSearchRequest req) {
        List<QnaResponse> list = qnaMapper.findAll(req).stream()
                .map(qnaConverter::toResponse)
                .collect(Collectors.toList());
        return PageResponse.of(list, qnaMapper.count(req));
    }

    @Transactional
    public QnaResponse getDetail(Long id, String password) {
        Qna qna = findOrThrow(id);
        if ("Y".equals(qna.getIsSecret())) {
            passwordManager.verify(password, qnaMapper.findPasswordById(id));
        }
        qnaMapper.incrementViewCount(id);
        QnaAnswer answer = qnaAnswerMapper.findByQnaId(id);
        return qnaConverter.toResponse(qna.toBuilder().answer(answer).build());
    }

    @Transactional
    public void create(QnaCreateRequest req) {
        qnaMapper.insert(Qna.builder()
                .writer(req.getWriter())
                .password(passwordManager.encode(req.getPassword()))
                .title(req.getTitle()).content(req.getContent())
                .isSecret(req.getIsSecret()).build());
    }

    @Transactional
    public void update(Long id, QnaUpdateRequest req) {
        checkNotAnswered(findOrThrow(id));
        passwordManager.verify(req.getPassword(), qnaMapper.findPasswordById(id));
        qnaMapper.update(Qna.builder()
                .id(id).title(req.getTitle())
                .content(req.getContent()).isSecret(req.getIsSecret()).build());
    }

    @Transactional
    public void delete(Long id, String password) {
        checkNotAnswered(findOrThrow(id));
        passwordManager.verify(password, qnaMapper.findPasswordById(id));
        qnaMapper.delete(id);
    }

    @Transactional
    public void answer(Long id, QnaAnswerRequest req) {
        if ("Y".equals(findOrThrow(id).getIsAnswered())) {
            throw new BusinessException(ErrorCode.ANSWER_ALREADY_EXISTS);
        }
        qnaAnswerMapper.insert(QnaAnswer.builder().qnaId(id).content(req.getContent()).build());
        qnaMapper.markAnswered(id);
    }

    @Transactional
    public QnaResponse getDetailByAdmin(Long id) {
        Qna qna = findOrThrow(id);
        qnaMapper.incrementViewCount(id);
        QnaAnswer answer = qnaAnswerMapper.findByQnaId(id);
        return qnaConverter.toResponse(qna.toBuilder().answer(answer).build());
    }

    @Transactional
    public void forceDelete(Long id) {
        findOrThrow(id);
        qnaMapper.delete(id);
    }

    private void checkNotAnswered(Qna qna) {
        if ("Y".equals(qna.getIsAnswered())) {
            throw new BusinessException(ErrorCode.CANNOT_MODIFY_ANSWERED);
        }
    }

    private Qna findOrThrow(Long id) {
        return qnaMapper.findById(id)
                .orElseThrow(BoardNotFoundException::new);
    }
}
