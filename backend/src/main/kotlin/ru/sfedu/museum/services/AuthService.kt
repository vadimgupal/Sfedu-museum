package ru.sfedu.museum.services

import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.stereotype.Service
import ru.sfedu.museum.db.entities.User
import ru.sfedu.museum.db.jpaRepositories.UserRepository
import ru.sfedu.museum.exeptions.InvalidLoginException
import ru.sfedu.museum.exeptions.InvalidPasswordException
import ru.sfedu.museum.exeptions.LoginAlreadyExistsException
import ru.sfedu.museum.exeptions.UserNotFoundException
import ru.sfedu.museum.exeptions.WrongOldPasswordException

@Service
class AuthService(val usersRepo: UserRepository, val encoder: PasswordEncoder) {
    fun registerUser(username: String, password: String) : User {
        if (username.isBlank()) {
            throw InvalidLoginException()
        }

        if (password.isBlank()) {
            throw InvalidPasswordException()
        }

        if(usersRepo.existsByLogin(username)) {
            throw LoginAlreadyExistsException()
        }
        val user = User()
        user.login = username
        user.passwordHash = encoder.encode(password) ?: throw IllegalStateException("Password encoding failed")
        return usersRepo.save(user)
    }

    fun updatePassword(username: String, oldPassword: String, newPassword: String) : User {
        val user = usersRepo.findByLogin(username) ?: throw UserNotFoundException()
        if(!encoder.matches(oldPassword, user.passwordHash)) {
            throw WrongOldPasswordException()
        }
        user.passwordHash = encoder.encode(newPassword) ?: throw IllegalStateException("Password encoding failed")
        return usersRepo.save(user)
    }
}