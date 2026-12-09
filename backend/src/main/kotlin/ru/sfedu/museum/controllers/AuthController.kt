package ru.sfedu.museum.controllers

import org.springframework.http.HttpStatus
import org.springframework.http.ResponseEntity
import org.springframework.security.authentication.AuthenticationManager
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken
import org.springframework.security.core.context.SecurityContextHolder
import org.springframework.security.web.context.HttpSessionSecurityContextRepository
import org.springframework.web.bind.annotation.PostMapping
import org.springframework.web.bind.annotation.RequestMapping
import org.springframework.web.bind.annotation.RequestParam
import org.springframework.web.bind.annotation.RestController
import ru.sfedu.museum.services.AuthService
import jakarta.servlet.http.HttpServletRequest
import jakarta.servlet.http.HttpServletResponse
import org.springframework.security.core.Authentication
import org.springframework.web.bind.annotation.GetMapping
import ru.sfedu.museum.exeptions.UserNotFoundException

@RestController
@RequestMapping("/api/auth")
class AuthController(
    private val authService: AuthService,
    private val authenticationManager: AuthenticationManager
) {
    private val securityContextRepository =
        HttpSessionSecurityContextRepository()

    @PostMapping("/register")
    fun register(
        @RequestParam login: String,
        @RequestParam password: String,
        request: HttpServletRequest,
        response: HttpServletResponse
    ): ResponseEntity<String> {

        val user = authService.registerUser(login, password)

        val authRequest =
            UsernamePasswordAuthenticationToken.unauthenticated(
                login,
                password
            )

        val authentication =
            authenticationManager.authenticate(authRequest)

        val context = SecurityContextHolder.createEmptyContext()
        context.authentication = authentication
        SecurityContextHolder.setContext(context)

        securityContextRepository.saveContext(
            context,
            request,
            response
        )

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body("User ${user.login} was registered successfully")
    }

    @PostMapping("/update-password")
    fun updatePassword(authentication: Authentication, @RequestParam oldPassword: String, @RequestParam newPassword: String): ResponseEntity<String> {
        val login = authentication.name ?: throw UserNotFoundException()

        authService.updatePassword(login, oldPassword, newPassword)
        return ResponseEntity.ok("Password updated successfully")
    }

    @GetMapping("/me")
    fun me(authentication: Authentication): Map<String, String> {
        val authority = authentication.authorities
            .first()
            .authority
            ?: throw IllegalStateException("User has no authority")

        val role = authority.removePrefix("ROLE_")

        return mapOf(
            "login" to authentication.name,
            "role" to role
        )
    }
}