package com.spdiginova.grampanchayat.repository.notice;

import com.spdiginova.grampanchayat.entity.notice.Notice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface NoticeRepository extends JpaRepository<Notice, Long> {

    @Query("""
        SELECT n FROM Notice n
        WHERE n.active = true
        AND n.published = true
        AND n.publishDate <= :today
        AND (n.expiryDate IS NULL OR n.expiryDate >= :today)
        ORDER BY n.publishDate DESC
    """)
    List<Notice> findPublicNotices(@Param("today") LocalDate today);

    @Query("""
        SELECT n FROM Notice n
        WHERE n.id = :id
        AND n.active = true
        AND n.published = true
        AND n.publishDate <= :today
        AND (n.expiryDate IS NULL OR n.expiryDate >= :today)
    """)
    Optional<Notice> findPublicNoticeById(
            @Param("id") Long id,
            @Param("today") LocalDate today
    );

    List<Notice> findAllByOrderByCreatedAtDesc();

    Optional<Notice> findByIdAndActiveTrue(Long id);
}