package com.study.common.util;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;

public final class DateTimeUtils {
    private static final DateTimeFormatter FMT = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    private DateTimeUtils() {}

    public static String format(LocalDateTime dt) {
        return dt != null ? dt.format(FMT) : "";
    }
}
