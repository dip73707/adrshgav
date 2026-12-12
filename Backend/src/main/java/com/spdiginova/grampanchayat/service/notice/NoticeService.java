package com.spdiginova.grampanchayat.service.notice;

import com.spdiginova.grampanchayat.dto.request.NoticeRequest;
import com.spdiginova.grampanchayat.dto.response.NoticeResponse;
import com.spdiginova.grampanchayat.entity.notice.Notice;
import com.spdiginova.grampanchayat.repository.notice.NoticeRepository;
import com.spdiginova.grampanchayat.repository.village.VillageRepository;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;

@Service
public class NoticeService {

    private final NoticeRepository noticeRepository;
    private final VillageRepository villageRepository;

    public NoticeService(
            NoticeRepository noticeRepository,
            VillageRepository villageRepository) {
        this.noticeRepository = noticeRepository;
        this.villageRepository = villageRepository;
    }

    @Transactional(readOnly = true)
    public List<NoticeResponse> getPublicNotices() {
        return noticeRepository.findPublicNotices(LocalDate.now())
                .stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public NoticeResponse getPublicNoticeById(Long id) {
        Notice notice = noticeRepository
                .findPublicNoticeById(id, LocalDate.now())
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Published notice not found"));
        return toResponse(notice);
    }

    @Transactional(readOnly = true)
    public List<NoticeResponse> getAllNoticesForManagement() {
        return noticeRepository.findAllByOrderByCreatedAtDesc()
                .stream().map(this::toResponse).toList();
    }

    @Transactional(readOnly = true)
    public NoticeResponse getNoticeForManagement(Long id) {
        return toResponse(getActiveNotice(id));
    }

    public NoticeResponse createNotice(NoticeRequest request) {
        validateRequest(request);
        checkVillage(request.villageId());

        Notice notice = new Notice();
        applyRequest(notice, request);

        return toResponse(noticeRepository.save(notice));
    }

    public NoticeResponse updateNotice(Long id, NoticeRequest request) {
        validateRequest(request);
        checkVillage(request.villageId());

        Notice notice = getActiveNotice(id);
        applyRequest(notice, request);

        return toResponse(noticeRepository.save(notice));
    }

    public NoticeResponse updatePublishStatus(Long id, boolean published) {
        Notice notice = getActiveNotice(id);
        notice.setPublished(published);

        return toResponse(noticeRepository.save(notice));
    }

    public void deleteNotice(Long id) {
        Notice notice = getActiveNotice(id);
        notice.setActive(false);
        notice.setPublished(false);
        noticeRepository.save(notice);
    }

    private void validateRequest(NoticeRequest request) {
        if (request.expiryDate() != null
                && request.expiryDate().isBefore(request.publishDate())) {
            throw new ResponseStatusException(
                    HttpStatus.BAD_REQUEST,
                    "Expiry date cannot be before publish date");
        }
    }

    private void checkVillage(Long villageId) {
        if (!villageRepository.existsById(villageId)) {
            throw new ResponseStatusException(
                    HttpStatus.NOT_FOUND, "Village not found");
        }
    }

    private Notice getActiveNotice(Long id) {
        return noticeRepository.findByIdAndActiveTrue(id)
                .orElseThrow(() -> new ResponseStatusException(
                        HttpStatus.NOT_FOUND, "Notice not found"));
    }

    private void applyRequest(Notice notice, NoticeRequest request) {
        notice.setVillageId(request.villageId());
        notice.setNoticeTitle(request.noticeTitle());
        notice.setNoticeDescription(request.noticeDescription());
        notice.setNoticeCategory(request.noticeCategory());
        notice.setAttachmentUrl(request.attachmentUrl());
        notice.setPublishDate(request.publishDate());
        notice.setExpiryDate(request.expiryDate());
        notice.setPublished(request.published());
    }

    private NoticeResponse toResponse(Notice notice) {
        return new NoticeResponse(
                notice.getId(),
                notice.getVillageId(),
                notice.getNoticeTitle(),
                notice.getNoticeDescription(),
                notice.getNoticeCategory(),
                notice.getAttachmentUrl(),
                notice.getPublishDate(),
                notice.getExpiryDate(),
                notice.isPublished(),
                notice.isActive(),
                notice.getCreatedAt(),
                notice.getUpdatedAt()
        );
    }
}