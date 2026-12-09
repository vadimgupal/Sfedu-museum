package ru.sfedu.museum.advice

import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.web.bind.annotation.ExceptionHandler
import org.springframework.web.bind.annotation.RestControllerAdvice
import ru.sfedu.museum.exeptions.InvalidLoginException
import ru.sfedu.museum.exeptions.LoginAlreadyExistsException
import ru.sfedu.museum.exeptions.UserNotFoundException
import ru.sfedu.museum.exeptions.WrongOldPasswordException

@RestControllerAdvice
class GlobalExceptionHandler {
    @ExceptionHandler(LoginAlreadyExistsException::class)
    fun handleLoginExists(e: LoginAlreadyExistsException): ResponseEntity<String> {
        return ResponseEntity
            .status(HttpStatus.CONFLICT)
            .body(e.message)
    }

    @ExceptionHandler(UserNotFoundException::class)
    fun handleUserNotFound(e: UserNotFoundException): ResponseEntity<String> {
        return ResponseEntity
            .status(HttpStatus.NOT_FOUND)
            .body(e.message)
    }

    @ExceptionHandler(WrongOldPasswordException::class)
    fun handleWrongPassword(e: WrongOldPasswordException): ResponseEntity<String> {
        return ResponseEntity
            .status(HttpStatus.BAD_REQUEST)
            .body(e.message)
    }

    @ExceptionHandler(InvalidLoginException::class)
    fun handleInvalidLogin(exception: InvalidLoginException): ResponseEntity<String> {
        return ResponseEntity
            .badRequest()
            .body(exception.message)
    }
}