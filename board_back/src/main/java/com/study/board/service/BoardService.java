package com.study.board.service;

import com.study.board.domain.Board;
import com.study.board.dto.*;
import com.study.board.mapper.BoardMapper;
import com.study.common.dto.PageResponse;
import com.study.common.exception.BoardNotFoundException;
import com.study.common.security.PasswordManager;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BoardService {

    private final BoardMapper boardMapper;
    private final PasswordManager passwordManager;
    private final BoardConverter boardConverter;

    @Transactional(readOnly = true)
    public PageResponse<BoardResponse> getList(BoardSearchRequest searchRequest) {
        List<BoardResponse> list = boardMapper.findAll(searchRequest).stream()
                .map(boardConverter::toResponse)
                .collect(Collectors.toList());
        return PageResponse.of(list, boardMapper.count(searchRequest));
    }

    @Transactional
    public BoardResponse getDetail(Long id) {
        Board board = findOrThrow(id);
        boardMapper.incrementViewCount(id);
        return boardConverter.toResponse(board);
    }

    @Transactional
    public void create(BoardCreateRequest request) {
        boardMapper.insert(Board.builder()
                .categoryId(request.getCategoryId())
                .writer(request.getWriter())
                .password(passwordManager.encode(request.getPassword()))
                .title(request.getTitle())
                .content(request.getContent())
                .build());
    }

    @Transactional
    public void update(Long id, BoardUpdateRequest request) {
        findOrThrow(id);
        passwordManager.verify(request.getPassword(), boardMapper.findPasswordById(id));
        boardMapper.update(Board.builder()
                .id(id)
                .categoryId(request.getCategoryId())
                .title(request.getTitle())
                .content(request.getContent())
                .build());
    }

    @Transactional
    public void delete(Long id, String password) {
        findOrThrow(id);
        passwordManager.verify(password, boardMapper.findPasswordById(id));
        boardMapper.delete(id);
    }

    private Board findOrThrow(Long id) {
        return boardMapper.findById(id)
                .orElseThrow(BoardNotFoundException::new);
    }
}
