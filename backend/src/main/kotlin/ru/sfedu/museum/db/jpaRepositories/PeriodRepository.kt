package ru.sfedu.museum.db.jpaRepositories

import org.springframework.data.jpa.repository.JpaRepository
import ru.sfedu.museum.db.entities.Period

interface PeriodRepository : JpaRepository<Period, Long> {
}