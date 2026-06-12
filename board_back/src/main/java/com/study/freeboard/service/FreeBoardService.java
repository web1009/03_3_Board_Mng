package com.study.freeboard.service;

import com.study.common.dto.PageResponse;
import com.study.common.exception.BoardNotFoundException;
import com.study.common.file.UploadedFile;
import com.study.common.security.PasswordManager;
import com.study.freeboard.domain.FreeBoard;
import com.study.freeboard.domain.FreeFile;
import com.study.freeboard.dto.*;
import com.study.freeboard.mapper.FreeBoardMapper;
import com.study.freeboard.mapper.FreeFileMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class FreeBoardService {

    private final FreeBoardMapper freeBoardMapper;
    private final FreeFileMapper freeFileMapper;
    private final PasswordManager passwordManager;
    private final FreeBoardConverter freeBoardConverter;

    @Transactional(readOnly = true)
    public PageResponse<FreeBoardResponse> getList(FreeBoardSearchRequest req) {
        List<FreeBoardResponse> list = freeBoardMapper.findAll(req).stream()
                .map(freeBoardConverter::toResponse)
                .collect(Collectors.toList());
        return PageResponse.of(list, freeBoardMapper.count(req));
    }

    @Transactional
    public FreeBoardResponse getDetail(Long id) {
        FreeBoard board = findOrThrow(id);
        freeBoardMapper.incrementViewCount(id);
        List<FreeFile> files = freeFileMapper.findByFreeId(id);
        return freeBoardConverter.toResponse(board.toBuilder().files(files).build());
    }

    @Transactional
    public void create(FreeBoardCreateRequest req, List<UploadedFile> uploadedFiles) {
        FreeBoard board = FreeBoard.builder()
                .categoryId(req.getCategoryId())
                .writer(req.getWriter())
                .password(passwordManager.encode(req.getPassword()))
                .title(req.getTitle())
                .content(req.getContent())
                .build();
        freeBoardMapper.insert(board);
        persistFiles(board.getId(), uploadedFiles);
    }

    @Transactional
    public void update(Long id, FreeBoardUpdateRequest req, List<UploadedFile> uploadedFiles) {
        findOrThrow(id);
        passwordManager.verify(req.getPassword(), freeBoardMapper.findPasswordById(id));
        freeBoardMapper.update(FreeBoard.builder()
                .id(id).categoryId(req.getCategoryId())
                .title(req.getTitle()).content(req.getContent()).build());
        persistFiles(id, uploadedFiles);
    }

    @Transactional
    public void delete(Long id, String password) {
        findOrThrow(id);
        passwordManager.verify(password, freeBoardMapper.findPasswordById(id));
        freeBoardMapper.delete(id);
    }

    @Transactional
    public void forceDelete(Long id) {
        findOrThrow(id);
        freeBoardMapper.delete(id);
    }

    private void persistFiles(Long freeId, List<UploadedFile> uploadedFiles) {
        uploadedFiles.forEach(uploadedFile -> freeFileMapper.insert(FreeFile.builder()
                .freeId(freeId)
                .originalName(uploadedFile.getOriginalName())
                .storedName(uploadedFile.getStoredName())
                .fileSize(uploadedFile.getFileSize())
                .build()));
    }

    private FreeBoard findOrThrow(Long id) {
        return freeBoardMapper.findById(id)
                .orElseThrow(BoardNotFoundException::new);
    }
}
