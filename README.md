# eBrainSoft 포트폴리오 게시판 시스템

공지사항·자유게시판·갤러리·문의게시판으로 구성된 SPA(사용자) + MPA(관리자) 복합 웹 게시판 시스템

---

## 시스템 구성

| 구분 | 방식 | 경로 |
|------|------|------|
| 사용자 화면 | SPA (Single Page Application) | `board_front/my-app` |
| 관리자 화면 | MPA (Multi Page Application) | `board_admin` |
| 백엔드 API | REST API (Spring Boot) | `board_back` |

### 사용자 역할

| 역할 | 권한 |
|------|------|
| 비로그인 사용자 | 공지사항·자유게시판·갤러리·문의게시판 목록/상세 조회 |
| 로그인 사용자 | 자유게시판·갤러리·문의게시판 글 등록/수정/삭제, 댓글 작성 |
| 관리자 | 모든 게시판 관리, 카테고리 관리, 공지사항 등록, 문의 답변 |

---

## 기술 스택

### 백엔드

| 항목 | 기술 | 버전 |
|------|------|------|
| Language | Java | 17 |
| Framework | Spring Boot | 2.7.0 |
| ORM | MyBatis | 2.3.1 |
| Database | MariaDB | - |
| JDBC Driver | mariadb-java-client | 3.3.3 |
| Security | Spring Security (BCrypt) | 5.7.0 |
| Validation | Spring Boot Starter Validation | - |
| Build Tool | Gradle | - |
| Utility | Lombok | 1.18.30 |

### 프론트엔드

| 항목 | 기술 | 버전 |
|------|------|------|
| Language | JavaScript (JSX) | - |
| Framework | React | 19.2.6 |
| Routing | React Router DOM | 7.15.0 |
| HTTP Client | Axios | 1.16.1 |
| Form | React Hook Form | 7.75.0 |
| Validation | Zod | 4.4.3 |
| Build Tool | Vite | 8.0.12 |

---

## 프로젝트 구조

```
board/
├── board_back/                          # Spring Boot 백엔드
│   ├── build.gradle
│   ├── settings.gradle
│   ├── docker/
│   │   └── docker-compose.yml
│   └── src/main/
│       ├── java/com/study/
│       │   ├── EBrainApplication.java
│       │   ├── config/
│       │   │   ├── AppConfig.java               # BCrypt Bean 설정
│       │   │   └── CorsConfig.java              # CORS 설정
│       │   ├── controller/
│       │   │   └── BoardRestController.java     # REST API
│       │   ├── service/
│       │   │   ├── BoardService.java
│       │   │   └── CommentService.java          # 미구현
│       │   ├── mapper/
│       │   │   ├── BoardMapper.java
│       │   │   └── CategoryMapper.java
│       │   ├── domain/
│       │   │   ├── Board.java
│       │   │   ├── SearchDto.java               # 검색 조건 + 페이징
│       │   │   ├── CategoryDto.java
│       │   │   ├── CommentDto.java
│       │   │   └── AttachmentDto.java
│       │   ├── dto/
│       │   │   ├── BoardRequestDto.java
│       │   │   ├── BoardUpdateRequestDto.java
│       │   │   └── BoardResponseDto.java
│       │   ├── common/
│       │   │   ├── ApiResponse.java             # 공통 응답 래퍼
│       │   │   ├── ErrorCode.java
│       │   │   └── FieldErrorDetail.java
│       │   ├── exception/
│       │   │   ├── BusinessException.java
│       │   │   ├── BoardNotFoundException.java
│       │   │   ├── PasswordMismatchException.java
│       │   │   └── GlobalExceptionHandler.java
│       │   └── utils/
│       │       └── PasswordUtil.java            # BCrypt 유틸
│       └── resources/
│           ├── application.yml
│           ├── application-dev.yml
│           ├── mapper/
│           │   ├── BoardMapper.xml
│           │   └── CategoryMapper.xml
│           └── sql/
│               └── schema.sql                   # DDL + 초기 데이터
│
├── board_front/
│   └── my-app/                                  # 사용자 화면 (SPA)
│       ├── package.json
│       ├── vite.config.js
│       └── src/
│           ├── api/
│           │   └── boardApi.js
│           ├── utils/
│           │   ├── apiClient.js                 # Axios 인스턴스
│           │   └── pagination.js
│           ├── schemas/
│           │   └── boardSchema.js               # Zod 유효성 스키마
│           ├── layouts/
│           │   └── MainLayout.jsx
│           ├── components/
│           │   └── Pagination.jsx
│           └── pages/
│               ├── BoardList.jsx
│               ├── BoardDetail.jsx
│               ├── BoardWrite.jsx
│               └── BoardEdit.jsx
│
└── board_admin/                                 # 관리자 화면 (MPA)
    └── src/
        ├── pages/
        │   ├── notice/
        │   ├── freeboard/
        │   ├── gallery/
        │   └── qna/
        └── api/
```

---

## 실행 방법

### 사전 조건

- Java 17+
- Node.js 18+
- MariaDB (localhost:3306)

### 1. 데이터베이스 초기화

```sql
CREATE DATABASE spring_board CHARACTER SET utf8mb4;
USE spring_board;
-- board_back/src/main/resources/sql/schema.sql 실행
```

Docker를 사용하는 경우:

```bash
cd board_back/docker
docker-compose up -d
```

### 2. 백엔드 실행

```bash
cd board_back
./gradlew bootRun
# http://localhost:8080
```

### 3. 사용자 프론트엔드 실행

```bash
cd board_front/my-app
npm install
npm run dev
# http://localhost:5173
```

### 4. 관리자 프론트엔드 실행

```bash
cd board_admin
npm install
npm run dev
```

---

## 환경 설정

### 백엔드 (application-dev.yml)

```yaml
spring:
  datasource:
    driver-class-name: org.mariadb.jdbc.Driver
    url: jdbc:mariadb://localhost:3306/spring_board
    username: root
    password: 1234
```

### 프론트엔드 프록시 (vite.config.js)

```js
server: {
  proxy: {
    '/api': 'http://localhost:8080'
  }
}
```

개발 환경에서 `/api/*` 요청을 백엔드(8080)로 프록시합니다.

### CORS 허용 설정

| 항목 | 값 |
|------|-----|
| 허용 Origin | `http://localhost:5173` |
| 허용 경로 | `/api/**` |
| 허용 메서드 | GET, POST, PUT, DELETE, OPTIONS |

---

## 데이터베이스 설계

### 테이블 관계

```
t_category (1) ──── (N) t_post (1) ──── (N) t_comment  [CASCADE DELETE]
                              (1) ──── (N) t_attachment
```

### 주요 테이블

#### t_post (게시글)

| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | INT PK | 게시글 ID |
| category_id | INT FK | 카테고리 |
| writer | VARCHAR(50) | 작성자 |
| password | VARCHAR(255) | BCrypt 암호화 비밀번호 |
| title | VARCHAR(200) | 제목 |
| content | TEXT | 내용 |
| view_count | INT | 조회수 |
| is_deleted | TINYINT(1) | 삭제 여부 (소프트 삭제) |
| reg_date | DATETIME | 등록일시 |

#### t_comment (댓글)

| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | INT PK | 댓글 ID |
| post_id | INT FK | 게시글 ID (CASCADE DELETE) |
| writer | VARCHAR(50) | 작성자 |
| content | TEXT | 내용 |

#### t_attachment (첨부파일)

| 컬럼 | 타입 | 설명 |
|------|------|------|
| id | INT PK | 첨부파일 ID |
| post_id | INT FK | 게시글 ID |
| original_name | VARCHAR(255) | 원본 파일명 |
| save_name | VARCHAR(255) | 저장 파일명 |
| file_size | BIGINT | 파일 크기(bytes) |

---

## API 명세

**Base URL**: `/api`

**공통 응답 형식**:
```json
{
  "success": true,
  "data": { ... },
  "errors": null
}
```

### 카테고리

| 메서드 | 경로 | 설명 |
|--------|------|------|
| GET | `/api/categories` | 카테고리 전체 목록 조회 |

### 게시글

| 메서드 | 경로 | 설명 |
|--------|------|------|
| GET | `/api/boards/list` | 목록 조회 (검색 + 페이징) |
| GET | `/api/boards/{id}/detail` | 상세 조회 (조회수 자동 증가) |
| POST | `/api/boards/upload` | 게시글 등록 |
| PUT | `/api/boards/{id}/update` | 게시글 수정 (비밀번호 검증) |
| DELETE | `/api/boards/{id}/delete` | 게시글 삭제 (소프트 삭제, 비밀번호 검증) |

### HTTP 상태 코드

| 상태 | 설명 |
|------|------|
| 400 | 유효성 검증 실패 |
| 401 | 비밀번호 불일치 |
| 404 | 게시글 미존재 |
| 500 | 서버 오류 |

---

## 화면 목록

### 사용자 화면

| 화면명 | 경로 |
|--------|------|
| 메인 페이지 | `/` |
| 로그인 | `/login` |
| 회원가입 | `/register` |
| 공지사항 목록 | `/notice` |
| 공지사항 상세 | `/notice/:id` |
| 자유게시판 목록 | `/free` |
| 자유게시판 상세 | `/free/:id` |
| 자유게시판 등록/수정 | `/free/write`, `/free/:id/edit` |
| 갤러리 목록 | `/gallery` |
| 갤러리 상세 | `/gallery/:id` |
| 갤러리 등록/수정 | `/gallery/write`, `/gallery/:id/edit` |
| 문의 게시판 목록 | `/qna` |
| 문의 게시판 상세 | `/qna/:id` |
| 문의 게시판 등록/수정 | `/qna/write`, `/qna/:id/edit` |

### 관리자 화면

| 화면명 | 경로 |
|--------|------|
| 로그인 | `/admin/login` |
| 공지사항 관리 목록 | `/admin/notice` |
| 공지사항 등록/수정 | `/admin/notice/write`, `/admin/notice/:id/edit` |
| 자유게시판 관리 목록 | `/admin/free` |
| 자유게시판 등록/수정 | `/admin/free/write`, `/admin/free/:id/edit` |
| 갤러리 관리 목록 | `/admin/gallery` |
| 갤러리 등록/수정 | `/admin/gallery/write`, `/admin/gallery/:id/edit` |
| 문의 게시판 관리 목록 | `/admin/qna` |
| 문의 게시판 답변 | `/admin/qna/:id` |

---

## 구현 현황

### 구현 완료

| 기능 | 비고 |
|------|------|
| 자유게시판 목록·상세·등록·수정·삭제 | 사용자 SPA |
| 카테고리 조회 | - |
| 비밀번호 기반 수정/삭제 검증 | BCrypt |
| 검색 (키워드·카테고리·날짜 범위) | - |
| 페이징 | - |
| 관리자 화면 UI 초안 | 공지·자유·갤러리·문의 게시판 |

### 미구현

| 기능 | 상태 |
|------|------|
| 댓글 CRUD | `CommentService.java` 클래스만 존재 |
| 첨부파일 업로드/다운로드 | API 미구현 |
| 갤러리 이미지 처리 | 미구현 |
| 회원 로그인/회원가입 | 미구현 |
| 공지사항·갤러리·문의게시판 (사용자) | 미구현 |
| 관리자 API 연동 | UI 초안만 완성 |

---

## 비기능 요구사항

| 구분 | 내용 |
|------|------|
| 보안 | 서버사이드 권한 검증 필수 (작성자 확인, 관리자 여부) |
| 보안 | 관리자 비밀번호 BCrypt 암호화 저장 |
| 보안 | 관리자 세션 만료 30분 |
| 파일 | 업로드 확장자·크기 서버사이드 검증 필수 |
| UX | 삭제·수정·취소 등 파괴적 행위 전 컨펌 다이얼로그 표시 |
| UX | 검색 조건은 목록 이탈 후 복귀 시 유지 |
