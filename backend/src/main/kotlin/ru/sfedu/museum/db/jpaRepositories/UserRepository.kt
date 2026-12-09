package ru.sfedu.museum.db.jpaRepositories

import org.springframework.data.jpa.repository.JpaRepository
import ru.sfedu.museum.db.entities.User

interface UserRepository : JpaRepository<User, Long> {
    fun existsByLogin(login: String): Boolean
    fun findByLogin(login: String): User?
}