package com.app.service;





import com.app.model.User;



import com.app.repository.UserRepository;

import com.app.security.JwtUtil;



import org.springframework.beans.factory.annotation.Autowired;



import org.springframework.stereotype.Service;





import java.time.LocalDate;

import java.util.List;

import java.util.Optional;





@Service



public class UserService {





    @Autowired



    private UserRepository userRepository;

    

    @Autowired

    private JwtUtil jwtUtil;





    // Signup



    public String signUp(User user) {



        Optional<User> existing = userRepository.findByEmail(user.getEmail());



        if(existing.isPresent()) return "User already exists!";





        user.setCreatedAt(LocalDate.now());

        

        user.setStatus("pending");



        userRepository.save(user);



        return "User registered successfully , Awaiting admin approval";



    }





    // Login



   



    public String login(String email, String password) {

        Optional<User> optionalUser = userRepository.findByEmail(email);



        if (optionalUser.isPresent()) {

            User user = optionalUser.get();



            if (!user.getPassword().equals(password)) {

                return "Invalid credentials";

            }



            if (!"approved".equalsIgnoreCase(user.getStatus())) {

                return "Your account is pending approval by admin.";

            }



            return jwtUtil.generateToken(email);

        }



        return "Invalid credentials";

    }





    // Get user by ID



    public User getUserById(int userId) {



        return userRepository.findById(userId).orElse(null);



    }

    

    

    public List<User> getPendingUsers() {

        return userRepository.findByStatus("pending");

    }



    public String updateUserStatus(int userId, String status) {

        Optional<User> optionalUser = userRepository.findById(userId);

        if (optionalUser.isPresent()) {

            User user = optionalUser.get();

            user.setStatus(status);

            userRepository.save(user);

            return "User status updated to " + status;

        }

        return "User not found";

    }





}
