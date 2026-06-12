package com.study.common.file;

import com.study.common.exception.BusinessException;
import com.study.common.exception.ErrorCode;
import org.springframework.web.multipart.MultipartFile;

import java.util.Arrays;
import java.util.List;

public class FileValidator {

    public static void validateFreeFiles(List<MultipartFile> files) {
        if (files == null || files.isEmpty()) return;
        List<String> allowed = Arrays.asList("jpg", "jpeg", "gif", "png", "zip");
        long maxSize = 2 * 1024 * 1024L;
        validate(files, allowed, maxSize, 5);
    }

    public static void validateGalleryImages(List<MultipartFile> files) {
        if (files == null || files.isEmpty()) return;
        List<String> allowed = Arrays.asList("jpg", "jpeg", "gif", "png");
        long maxSize = 1024 * 1024L;
        validate(files, allowed, maxSize, 20);
    }

    private static void validate(List<MultipartFile> files, List<String> allowed,
                                  long maxSize, int maxCount) {
        if (files.size() > maxCount) {
            throw new BusinessException(ErrorCode.FILE_COUNT_EXCEEDED);
        }
        for (MultipartFile file : files) {
            if (file.isEmpty()) continue;
            String ext = extractExtension(file.getOriginalFilename());
            if (!allowed.contains(ext)) {
                throw new BusinessException(ErrorCode.FILE_TYPE_NOT_ALLOWED);
            }
            if (file.getSize() > maxSize) {
                throw new BusinessException(ErrorCode.FILE_SIZE_EXCEEDED);
            }
        }
    }

    private static String extractExtension(String filename) {
        if (filename == null || !filename.contains(".")) return "";
        return filename.substring(filename.lastIndexOf('.') + 1).toLowerCase();
    }
}
