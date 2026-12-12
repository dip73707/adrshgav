package com.spdiginova.grampanchayat.controller.notice;

import com.spdiginova.grampanchayat.dto.request.NoticeRequest;
import com.spdiginova.grampanchayat.dto.request.NoticePublishStatusRequest;
import com.spdiginova.grampanchayat.dto.response.NoticeResponse;
import com.spdiginova.grampanchayat.service.notice.NoticeService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/notices")
public class NoticeController {

    private final NoticeService noticeService;

    public NoticeController(NoticeService noticeService) {
        this.noticeService = noticeService;
    }

    @GetMapping
    public ResponseEntity<List<NoticeResponse>> getPublicNotices() {
        return ResponseEntity.ok(noticeService.getPublicNotices());
    }

    @GetMapping("/{id}")
    public ResponseEntity<NoticeResponse> getPublicNoticeById(
            @PathVariable Long id) {
        return ResponseEntity.ok(noticeService.getPublicNoticeById(id));
    }

    @GetMapping("/management")
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public ResponseEntity<List<NoticeResponse>> getAllNoticesForManagement() {
        return ResponseEntity.ok(
                noticeService.getAllNoticesForManagement());
    }

    @GetMapping("/management/{id}")
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public ResponseEntity<NoticeResponse> getNoticeForManagement(
            @PathVariable Long id) {
        return ResponseEntity.ok(
                noticeService.getNoticeForManagement(id));
    }

    @PostMapping
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public ResponseEntity<NoticeResponse> createNotice(
            @Valid @RequestBody NoticeRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(noticeService.createNotice(request));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public ResponseEntity<NoticeResponse> updateNotice(
            @PathVariable Long id,
            @Valid @RequestBody NoticeRequest request) {
        return ResponseEntity.ok(noticeService.updateNotice(id, request));
    }

    @PatchMapping("/{id}/publish-status")
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public ResponseEntity<NoticeResponse> updatePublishStatus(
            @PathVariable Long id,
            @RequestBody NoticePublishStatusRequest request) {
        return ResponseEntity.ok(
                noticeService.updatePublishStatus(id, request.published()));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('GRAM_SEVAK')")
    public ResponseEntity<Void> deleteNotice(@PathVariable Long id) {
        noticeService.deleteNotice(id);
        return ResponseEntity.noContent().build();
    }
}