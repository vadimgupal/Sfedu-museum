package ru.sfedu.museum.db.jpaRepositories

import org.springframework.data.jpa.repository.JpaRepository
import ru.sfedu.museum.db.entities.Item

interface ItemRepository : JpaRepository<Item, Long> {
}