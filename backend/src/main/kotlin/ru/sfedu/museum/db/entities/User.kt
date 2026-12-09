package ru.sfedu.museum.db.entities

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.Table

@Entity
@Table(name = "users")
class User (
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,

    @Column(nullable = false, unique = true)
    var login : String = "",

    @Column(name="password_hash", nullable = false)
    var passwordHash : String = "",

    @Column(nullable = false)
    var role: String = "USER"
)