package com.app.service;









import com.app.model.User;



import com.app.repository.UserRepository;



import org.springframework.beans.factory.annotation.Autowired;



import org.springframework.stereotype.Service;





import java.time.LocalDate;



import java.util.Optional;





@Service



public class UserService {





    @Autowired



    private UserRepository userRepository;





    // Signup



    public String signUp(User user) {



        Optional<User> existing = userRepository.findByEmail(user.getEmail());



        if(existing.isPresent()) return "User already exists!";





        user.setCreatedAt(LocalDate.now());



        userRepository.save(user);



        return "User registered successfully";



    }





    // Login



    public String login(String email, String password) {



        Optional<User> optionalUser = userRepository.findByEmail(email);



        if(optionalUser.isPresent() && optionalUser.get().getPassword().equals(password)) {



            return "Login successful";



        } else {



            return "Invalid credentials";



        }



    }





    // Get user by ID



    public User getUserById(int userId) {



        return userRepository.findById(userId).orElse(null);



    }

    

    public Optional<User> findUserByEmail(String email) {

        return userRepository.findByEmail(email);

    }



}