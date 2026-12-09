package ru.sfedu.museum.db.entities

import jakarta.persistence.Column
import jakarta.persistence.Entity
import jakarta.persistence.GeneratedValue
import jakarta.persistence.GenerationType
import jakarta.persistence.Id
import jakarta.persistence.Table

@Entity
@Table(name = "periods")
class Period(
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    var id: Long? = null,

    @Column(name = "start_year", nullable = false)
    var startYear: Int = 0,

    @Column(name = "end_year", nullable = false)
    var endYear: Int = 0
)