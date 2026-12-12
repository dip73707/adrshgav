
package com.spdiginova.grampanchayat.repository.village;

import com.spdiginova.grampanchayat.entity.village.VillageOfficial;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface VillageOfficialRepository
        extends JpaRepository<VillageOfficial, Long> {

    List<VillageOfficial> findAllByOrderByIdDesc();

    List<VillageOfficial> findByActiveTrueOrderByIdDesc();
}
