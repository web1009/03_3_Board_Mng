package com.study.common.file;

import com.study.common.exception.BusinessException;
import com.study.common.exception.ErrorCode;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.util.UUID;

@Service
public class FileUploadService {

    private static final Logger log = LoggerFactory.getLogger(FileUploadService.class);

    @Value("${file.upload-dir}")
    private String uploadDir;

    public UploadedFile save(MultipartFile file, String subDir) {
        String originalName = file.getOriginalFilename();
        String extension = extractExtension(originalName);
        String storedName = UUID.randomUUID() + "." + extension;

        File dest = new File(uploadDir + File.separator + subDir, storedName);
        dest.getParentFile().mkdirs();

        try {
            file.transferTo(dest);
        } catch (IOException e) {
            log.error("파일 저장 실패: {}", originalName, e);
            throw new BusinessException(ErrorCode.FILE_UPLOAD_ERROR);
        }

        return new UploadedFile(originalName, storedName, file.getSize());
    }

    public void delete(String subDir, String storedName) {
        File file = new File(uploadDir + File.separator + subDir, storedName);
        if (file.exists() && !file.delete()) {
            log.warn("파일 삭제 실패: {}", file.getPath());
        }
    }

    private String extractExtension(String filename) {
        if (filename == null || !filename.contains(".")) return "";
        return filename.substring(filename.lastIndexOf('.') + 1).toLowerCase();
    }
}
