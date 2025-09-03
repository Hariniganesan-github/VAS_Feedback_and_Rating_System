package com.app.security;



import io.jsonwebtoken.*;

import org.springframework.stereotype.Component;



import java.util.Date;



@Component

public class JwtUtil {



    private final String SECRET_KEY = "verizonsecret123"; // use strong secret in real apps

    private final long EXPIRATION_TIME = 86400000; // 24 hours in milliseconds



    // Generate token for a user

    public String generateToken(String email) {

        return Jwts.builder()

                .setSubject(email) // use email as unique user identity

                .setIssuedAt(new Date())

                .setExpiration(new Date(System.currentTimeMillis() + EXPIRATION_TIME))

                .signWith(SignatureAlgorithm.HS512, SECRET_KEY)

                .compact();

    }



    // Extract email (subject) from token

    public String extractUsername(String token) {

        return Jwts.parser()

                .setSigningKey(SECRET_KEY)

                .parseClaimsJws(token)

                .getBody()

                .getSubject();

    }



    // Validate the token

    public boolean validateToken(String token) {

        try {

            Jwts.parser().setSigningKey(SECRET_KEY).parseClaimsJws(token);

            return true;

        } catch (JwtException e) {

            return false;

        }

    }

}

