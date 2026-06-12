package com.study.notice.service;

import com.study.common.dto.PageResponse;
import com.study.common.exception.BoardNotFoundException;
import com.study.notice.domain.Notice;
import com.study.notice.dto.*;
import com.study.notice.mapper.NoticeMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class NoticeService {

    private static final String SYSTEM_WRITER = "관리자";

    private final NoticeMapper noticeMapper;
    private final NoticeConverter noticeConverter;

    @Transactional(readOnly = true)
    public PageResponse<NoticeResponse> getList(NoticeSearchRequest req) {
        List<NoticeResponse> list = noticeMapper.findAll(req).stream()
                .map(noticeConverter::toResponse)
                .collect(Collectors.toList());
        return PageResponse.of(list, noticeMapper.count(req));
    }

    @Transactional(readOnly = true)
    public List<NoticeResponse> getPinned() {
        return noticeMapper.findPinned().stream()
                .map(noticeConverter::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public NoticeResponse getDetail(Long id) {
        Notice notice = findOrThrow(id);
        noticeMapper.incrementViewCount(id);
        return noticeConverter.toResponse(notice);
    }

    @Transactional
    public void create(NoticeCreateRequest req) {
        Notice notice = Notice.builder()
                .categoryId(req.getCategoryId())
                .title(req.getTitle())
                .content(req.getContent())
                .isPinned(req.getIsPinned())
                .writer(SYSTEM_WRITER)
                .build();
        noticeMapper.insert(notice);
    }

    @Transactional
    public void update(Long id, NoticeUpdateRequest req) {
        findOrThrow(id);
        Notice notice = Notice.builder()
                .id(id)
                .categoryId(req.getCategoryId())
                .title(req.getTitle())
                .content(req.getContent())
                .isPinned(req.getIsPinned())
                .build();
        noticeMapper.update(notice);
    }

    @Transactional
    public void delete(Long id) {
        findOrThrow(id);
        noticeMapper.delete(id);
    }

    private Notice findOrThrow(Long id) {
        return noticeMapper.findById(id)
                .orElseThrow(BoardNotFoundException::new);
    }
}
