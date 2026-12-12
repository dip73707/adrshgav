package com.spdiginova.grampanchayat.dto.response;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record NoticeResponse(
        Long id,
        Long villageId,
        String noticeTitle,
        String noticeDescription,
        String noticeCategory,
        String attachmentUrl,
        LocalDate publishDate,
        LocalDate expiryDate,
        boolean published,
        boolean active,
        LocalDateTime createdAt,
        LocalDateTime updatedAt
) {}