-- ============================================================
--  spring_board 스키마 DDL
--  DB: MariaDB / utf8mb4
-- ============================================================

CREATE DATABASE IF NOT EXISTS spring_board
    DEFAULT CHARACTER SET utf8mb4
    DEFAULT COLLATE utf8mb4_unicode_ci;

USE spring_board;

-- ============================================================
--  t_category  카테고리 (게시판 유형별 분류)
-- ============================================================
CREATE TABLE IF NOT EXISTS t_category (
    id         BIGINT      NOT NULL AUTO_INCREMENT,
    board_type VARCHAR(10) NOT NULL COMMENT 'NOTICE | FREE | GALLERY',
    name       VARCHAR(50) NOT NULL,
    created_at DATETIME    NOT NULL DEFAULT NOW(),

    PRIMARY KEY (id),
    UNIQUE KEY uq_category_board_name (board_type, name)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='카테고리';

-- ============================================================
--  t_notice  공지사항
-- ============================================================
CREATE TABLE IF NOT EXISTS t_notice (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    category_id BIGINT       NOT NULL,
    title       VARCHAR(100) NOT NULL,
    content     TEXT         NOT NULL,
    writer      VARCHAR(50)  NOT NULL DEFAULT '관리자',
    is_pinned   CHAR(1)      NOT NULL DEFAULT 'N' COMMENT '상단 고정 여부',
    view_count  INT          NOT NULL DEFAULT 0,
    is_deleted  CHAR(1)      NOT NULL DEFAULT 'N',
    created_at  DATETIME     NOT NULL DEFAULT NOW(),
    updated_at  DATETIME     NULL,

    PRIMARY KEY (id),
    CONSTRAINT fk_notice_category FOREIGN KEY (category_id) REFERENCES t_category (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='공지사항';

CREATE INDEX idx_notice_created_at  ON t_notice (created_at DESC);
CREATE INDEX idx_notice_is_pinned   ON t_notice (is_pinned);
CREATE INDEX idx_notice_is_deleted  ON t_notice (is_deleted);

-- ============================================================
--  t_free  자유게시판
-- ============================================================
CREATE TABLE IF NOT EXISTS t_free (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    category_id BIGINT       NOT NULL,
    writer      VARCHAR(10)  NOT NULL,
    password    VARCHAR(255) NOT NULL COMMENT 'BCrypt 해시',
    title       VARCHAR(100) NOT NULL,
    content     TEXT         NOT NULL,
    view_count  INT          NOT NULL DEFAULT 0,
    is_deleted  CHAR(1)      NOT NULL DEFAULT 'N',
    created_at  DATETIME     NOT NULL DEFAULT NOW(),
    updated_at  DATETIME     NULL,

    PRIMARY KEY (id),
    CONSTRAINT fk_free_category FOREIGN KEY (category_id) REFERENCES t_category (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='자유게시판';

CREATE INDEX idx_free_created_at ON t_free (created_at DESC);
CREATE INDEX idx_free_is_deleted ON t_free (is_deleted);

-- ============================================================
--  t_free_file  자유게시판 첨부파일
-- ============================================================
CREATE TABLE IF NOT EXISTS t_free_file (
    id            BIGINT       NOT NULL AUTO_INCREMENT,
    free_id       BIGINT       NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    stored_name   VARCHAR(255) NOT NULL COMMENT 'UUID 기반 저장명',
    file_size     BIGINT       NOT NULL DEFAULT 0,
    created_at    DATETIME     NOT NULL DEFAULT NOW(),

    PRIMARY KEY (id),
    CONSTRAINT fk_free_file_free FOREIGN KEY (free_id) REFERENCES t_free (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='자유게시판 첨부파일';

CREATE INDEX idx_free_file_free_id ON t_free_file (free_id);

-- ============================================================
--  t_gallery  갤러리
-- ============================================================
CREATE TABLE IF NOT EXISTS t_gallery (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    category_id BIGINT       NOT NULL,
    writer      VARCHAR(10)  NOT NULL,
    password    VARCHAR(255) NOT NULL COMMENT 'BCrypt 해시',
    title       VARCHAR(100) NOT NULL,
    content     TEXT         NOT NULL,
    view_count  INT          NOT NULL DEFAULT 0,
    is_deleted  CHAR(1)      NOT NULL DEFAULT 'N',
    created_at  DATETIME     NOT NULL DEFAULT NOW(),
    updated_at  DATETIME     NULL,

    PRIMARY KEY (id),
    CONSTRAINT fk_gallery_category FOREIGN KEY (category_id) REFERENCES t_category (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='갤러리';

CREATE INDEX idx_gallery_created_at ON t_gallery (created_at DESC);
CREATE INDEX idx_gallery_is_deleted ON t_gallery (is_deleted);

-- ============================================================
--  t_gallery_image  갤러리 이미지
-- ============================================================
CREATE TABLE IF NOT EXISTS t_gallery_image (
    id            BIGINT       NOT NULL AUTO_INCREMENT,
    gallery_id    BIGINT       NOT NULL,
    original_name VARCHAR(255) NOT NULL,
    stored_name   VARCHAR(255) NOT NULL,
    file_size     BIGINT       NOT NULL DEFAULT 0,
    sort_order    INT          NOT NULL DEFAULT 0 COMMENT '이미지 순서 (0이 썸네일)',
    created_at    DATETIME     NOT NULL DEFAULT NOW(),

    PRIMARY KEY (id),
    CONSTRAINT fk_gallery_image_gallery FOREIGN KEY (gallery_id) REFERENCES t_gallery (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='갤러리 이미지';

CREATE INDEX idx_gallery_image_gallery_id ON t_gallery_image (gallery_id, sort_order);

-- ============================================================
--  t_qna  문의게시판
-- ============================================================
CREATE TABLE IF NOT EXISTS t_qna (
    id          BIGINT       NOT NULL AUTO_INCREMENT,
    writer      VARCHAR(10)  NOT NULL,
    password    VARCHAR(255) NOT NULL COMMENT 'BCrypt 해시',
    title       VARCHAR(100) NOT NULL,
    content     TEXT         NOT NULL,
    is_secret   CHAR(1)      NOT NULL DEFAULT 'N' COMMENT '비밀글 여부',
    is_answered CHAR(1)      NOT NULL DEFAULT 'N' COMMENT '답변완료 여부',
    view_count  INT          NOT NULL DEFAULT 0,
    is_deleted  CHAR(1)      NOT NULL DEFAULT 'N',
    created_at  DATETIME     NOT NULL DEFAULT NOW(),
    updated_at  DATETIME     NULL,

    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='문의게시판';

CREATE INDEX idx_qna_created_at ON t_qna (created_at DESC);
CREATE INDEX idx_qna_is_deleted ON t_qna (is_deleted);

-- ============================================================
--  t_qna_answer  문의 답변
-- ============================================================
CREATE TABLE IF NOT EXISTS t_qna_answer (
    id         BIGINT   NOT NULL AUTO_INCREMENT,
    qna_id     BIGINT   NOT NULL,
    content    TEXT     NOT NULL,
    created_at DATETIME NOT NULL DEFAULT NOW(),

    PRIMARY KEY (id),
    UNIQUE KEY uq_qna_answer (qna_id),
    CONSTRAINT fk_qna_answer_qna FOREIGN KEY (qna_id) REFERENCES t_qna (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='문의 답변';

-- ============================================================
--  t_comment  댓글 (자유게시판 + 갤러리 공유)
-- ============================================================
CREATE TABLE IF NOT EXISTS t_comment (
    id         BIGINT      NOT NULL AUTO_INCREMENT,
    board_type VARCHAR(10) NOT NULL COMMENT 'FREE | GALLERY',
    board_id   BIGINT      NOT NULL,
    writer     VARCHAR(10) NOT NULL,
    password   VARCHAR(255) NOT NULL COMMENT 'BCrypt 해시',
    content    VARCHAR(500) NOT NULL,
    is_deleted CHAR(1)     NOT NULL DEFAULT 'N',
    created_at DATETIME    NOT NULL DEFAULT NOW(),

    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='댓글';

CREATE INDEX idx_comment_board ON t_comment (board_type, board_id, created_at);

-- ============================================================
--  t_admin  관리자 계정
-- ============================================================
CREATE TABLE IF NOT EXISTS t_admin (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    username   VARCHAR(50)  NOT NULL,
    password   VARCHAR(255) NOT NULL COMMENT 'BCrypt 해시',
    created_at DATETIME     NOT NULL DEFAULT NOW(),

    PRIMARY KEY (id),
    UNIQUE KEY uq_admin_username (username)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='관리자';

-- ============================================================
--  t_user  일반 회원
-- ============================================================
CREATE TABLE IF NOT EXISTS t_user (
    id         BIGINT       NOT NULL AUTO_INCREMENT,
    username   VARCHAR(50)  NOT NULL,
    password   VARCHAR(255) NOT NULL COMMENT 'BCrypt 해시',
    nickname   VARCHAR(50)  NOT NULL,
    created_at DATETIME     NOT NULL DEFAULT NOW(),

    PRIMARY KEY (id),
    UNIQUE KEY uq_user_username (username),
    UNIQUE KEY uq_user_nickname (nickname)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci COMMENT='일반 회원';

-- ============================================================
--  샘플 데이터
-- ============================================================
INSERT INTO t_category (board_type, name) VALUES
    ('NOTICE',  '공지'),
    ('NOTICE',  '이벤트'),
    ('FREE',    '일반'),
    ('FREE',    '질문'),
    ('GALLERY', '풍경'),
    ('GALLERY', '일상');
