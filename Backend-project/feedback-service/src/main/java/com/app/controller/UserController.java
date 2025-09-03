package com.app.controller;
import com.app.model.User;



import com.app.service.UserService;



import com.app.dto.LoginRequest;



import org.springframework.beans.factory.annotation.Autowired;



import org.springframework.web.bind.annotation.*;





@RestController



@RequestMapping("/api/users")



public class UserController {





    @Autowired



    private UserService userService;





    // -------------------- SIGNUP --------------------



    @PostMapping("/signup")



    public String signUp(@RequestBody User user) {



        return userService.signUp(user);



    }



    



    





    // -------------------- LOGIN --------------------



    @PostMapping("/login")



    public String login(@RequestBody LoginRequest loginRequest) {



        return userService.login(loginRequest.getEmail(), loginRequest.getPassword());



    }



    



    @GetMapping("/{userId}")



    public User getUserById(@PathVariable Integer userId) {



        return userService.getUserById(userId);



    }



    



    }

