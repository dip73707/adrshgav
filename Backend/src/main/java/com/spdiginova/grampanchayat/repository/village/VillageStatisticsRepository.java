
package com.spdiginova.grampanchayat.repository.village;

import com.spdiginova.grampanchayat.entity.village.VillageStatistics;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface VillageStatisticsRepository
        extends JpaRepository<VillageStatistics, Long> {

    Optional<VillageStatistics> findByVillage_Id(Long villageId);

    boolean existsByVillage_Id(Long villageId);
}
