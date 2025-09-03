package com.app.config;



import org.springframework.context.annotation.Bean;

import org.springframework.context.annotation.Configuration;

import org.springframework.web.servlet.config.annotation.CorsRegistry;

import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;



@Configuration

public class WebConfig {



    @Bean

    public WebMvcConfigurer corsConfigurer() {

        return new WebMvcConfigurer() {

            @Override

            public void addCorsMappings(CorsRegistry registry) {

                // This will apply the CORS configuration to all endpoints

                registry.addMapping("/**")

                        // Allow requests from your React development server

                        .allowedOrigins("http://localhost:3000")

                        // Allow all HTTP methods (GET, POST, PUT, DELETE, etc.)

                        .allowedMethods("*")

                        // Allow all request headers

                        .allowedHeaders("*");

            }

        };

    }

}
