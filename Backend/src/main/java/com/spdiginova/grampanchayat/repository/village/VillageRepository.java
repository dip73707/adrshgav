
package com.spdiginova.grampanchayat.repository.village;

import com.spdiginova.grampanchayat.entity.village.Village;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface VillageRepository extends JpaRepository<Village, Long> {

}
