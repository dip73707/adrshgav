
package com.spdiginova.grampanchayat.repository.developmentwork;

import com.spdiginova.grampanchayat.entity.developmentwork.DevelopmentWork;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DevelopmentWorkRepository
        extends JpaRepository<DevelopmentWork, Long> {

    List<DevelopmentWork> findByActiveTrueOrderByCreatedAtDesc();

    List<DevelopmentWork> findAllByOrderByCreatedAtDesc();

    List<DevelopmentWork> findByVillage_IdAndActiveTrueOrderByCreatedAtDesc(
            Long villageId);

    Optional<DevelopmentWork> findByIdAndActiveTrue(Long id);

    boolean existsByWorkOrderNumber(String workOrderNumber);

    boolean existsByWorkOrderNumberAndIdNot(
            String workOrderNumber, Long id);
}