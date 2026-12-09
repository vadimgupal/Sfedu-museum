package ru.sfedu.museum.config

import org.springframework.context.annotation.Bean
import org.springframework.context.annotation.Configuration
import org.springframework.http.HttpMethod
import org.springframework.security.authentication.AuthenticationManager
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration
import org.springframework.security.config.annotation.web.builders.HttpSecurity
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder
import org.springframework.security.crypto.password.PasswordEncoder
import org.springframework.security.web.SecurityFilterChain
import jakarta.servlet.http.HttpServletResponse

@Configuration
class SecurityConfig {
    @Bean
    fun passwordEncoder(): PasswordEncoder =
        BCryptPasswordEncoder()

    @Bean
    fun securityFilterChain(http: HttpSecurity): SecurityFilterChain {
        http
            .csrf { it.disable() }
            .authorizeHttpRequests {
                it.requestMatchers("/api/auth/register").permitAll()
                it.requestMatchers("/login").permitAll()

                it.requestMatchers(HttpMethod.GET, "/api/items/**").authenticated()

                it.requestMatchers(HttpMethod.POST, "/api/items/**").hasRole("ADMIN")
                it.requestMatchers(HttpMethod.PUT, "/api/items/**").hasRole("ADMIN")
                it.requestMatchers(HttpMethod.PATCH, "/api/items/**").hasRole("ADMIN")
                it.requestMatchers(HttpMethod.DELETE, "/api/items/**").hasRole("ADMIN")

                it.requestMatchers("/api/auth/me").authenticated()

                it.anyRequest().authenticated()
            }
            .formLogin {
                it.usernameParameter("login")
                it.passwordParameter("password")

                it.successHandler { _, response, _ ->
                    response.status = HttpServletResponse.SC_OK
                }

                it.failureHandler { _, response, _ ->
                    response.status = HttpServletResponse.SC_UNAUTHORIZED
                }

                it.permitAll()
            }
            .logout {
                it.logoutSuccessHandler { _, response, _ ->
                    response.status = HttpServletResponse.SC_OK
                }
                it.permitAll()
            }

        return http.build()
    }

    @Bean
    fun authenticationManager(cfg: AuthenticationConfiguration): AuthenticationManager {
        return cfg.authenticationManager
    }
}