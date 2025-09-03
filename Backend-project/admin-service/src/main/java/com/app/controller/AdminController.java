package com.app.controller;





import java.util.List;



import org.springframework.beans.factory.annotation.Autowired;



import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.GetMapping;

import org.springframework.web.bind.annotation.PathVariable;

import org.springframework.web.bind.annotation.PostMapping;

import org.springframework.web.bind.annotation.PutMapping;

import org.springframework.web.bind.annotation.RequestBody;



import org.springframework.web.bind.annotation.RequestMapping;



import org.springframework.web.bind.annotation.RestController;





import com.app.model.Admin;

import com.app.model.User;

import com.app.service.UserService;

import com.app.repository.AdminRepository;





@RestController



@RequestMapping("/api/admin")



public class AdminController {





    @Autowired



    private AdminRepository adminRepository;

    

    @Autowired

    private UserService userService;





    // ✅ Admin Signup



    @PostMapping("/signup")



    public ResponseEntity<String> adminSignup(@RequestBody Admin admin) {



        if (adminRepository.findByUsername(admin.getUsername()).isPresent()) {



            return ResponseEntity.badRequest().body("Username already exists!");



        }



        adminRepository.save(admin);



        return ResponseEntity.ok("Admin registered successfully!");



    }





    // ✅ Admin Login



    @PostMapping("/login")



    public ResponseEntity<String> adminLogin(@RequestBody Admin loginRequest) {



        return adminRepository.findByUsername(loginRequest.getUsername())



                .filter(admin -> admin.getPassword().equals(loginRequest.getPassword()))



                .map(admin -> ResponseEntity.ok("Admin login successful!"))



                .orElse(ResponseEntity.status(401).body("Invalid username or password"));



    }

    

    @GetMapping("/pending-users")

    public List<User> getPendingUsers() {

        return userService.getPendingUsers();

    }



    @PutMapping("/approve/{userId}")

    public String approveUser(@PathVariable int userId) {

        return userService.updateUserStatus(userId, "approved");

    }



    @PutMapping("/reject/{userId}")

    public String rejectUser(@PathVariable int userId) {

        return userService.updateUserStatus(userId, "rejected");

    }

}



