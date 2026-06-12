package com.study.notice.mapper;

import com.study.notice.domain.Notice;
import com.study.notice.dto.NoticeSearchRequest;
import org.apache.ibatis.annotations.Mapper;

import java.util.List;
import java.util.Optional;

@Mapper
public interface NoticeMapper {
    List<Notice> findAll(NoticeSearchRequest req);
    List<Notice> findPinned();
    Optional<Notice> findById(Long id);
    int count(NoticeSearchRequest req);
    void insert(Notice notice);
    void update(Notice notice);
    void delete(Long id);
    void incrementViewCount(Long id);
}
