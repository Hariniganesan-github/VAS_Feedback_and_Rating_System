package com.app.service;







import com.app.model.Feedback;





import com.app.repository.FeedbackRepository;



import com.app.service.UserService;



import com.app.model.User;





import org.springframework.beans.factory.annotation.Autowired;



import org.springframework.stereotype.Service;



import org.springframework.web.client.RestTemplate;





import java.time.LocalDate;



import java.time.temporal.ChronoUnit;



import java.util.List;

import java.util.Optional;





@Service



public class FeedbackService {





    @Autowired



    private FeedbackRepository feedbackRepository;



    



    @Autowired



    private UserService userService;







    public List<Feedback> getFeedbackByUserId(Integer userId) {



        return feedbackRepository.findByUserId(userId);



    }



    



    



    // New method to calculate overall average feedback



    public double getOverallAverageFeedback() {



        List<Feedback> allFeedbacks = feedbackRepository.findAll();



        if (allFeedbacks.isEmpty()) {



            return 0.0;



        }





        double total = 0.0;



        int count = 0;





        for (Feedback f : allFeedbacks) {



            total += f.getNetwork();



            total += f.getCommunication();



            total += f.getBandwidth();



            total += f.getServiceProviderCare();



            total += f.getOverallSatisfaction();



            count += 5; 



        }





        double average = total / count;



        return Math.round(average * 10.0) / 10.0; // round to 1 decimal



    }



    



    public String submitFeedback(Feedback feedback) {



       

    	    // Step 1: Assuming your Feedback object now contains the user's email

    	    // instead of their ID. If it still contains the ID, you'll need to

    	    // modify the Feedback class as well.

    	    String userEmail = feedback.getEmail();



    	    // Step 2: Call the new UserService method to get the user by email

    	    Optional<User> userOptional = userService.findUserByEmail(userEmail);



    	    if (userOptional.isEmpty()) {

    	        return "User not found. Cannot submit feedback.";

    	    }



    	    User user = userOptional.get();

    	    String userType = user.getUsertype();

    	    LocalDate createdAt = user.getCreatedAt();

    	    

    	    // ... rest of your feedback submission logic ...



        // Step 2: Implement the business logic for feedback submission



        if ("postpaid".equalsIgnoreCase(userType)) {



            // Postpaid users can always submit feedback



            feedbackRepository.save(feedback);



            return "Feedback submitted successfully.";



        } else if ("prepaid".equalsIgnoreCase(userType)) {



            // Prepaid users must have an account of 6 months or more



            long monthsSinceCreation = ChronoUnit.MONTHS.between(createdAt, LocalDate.now());



            if (monthsSinceCreation >= 6) {



                feedbackRepository.save(feedback);



                return "Feedback submitted successfully.";



            } else {



                return "Prepaid users must have an account older than 6 months to submit feedback.";



            }



        } else {



            return "Invalid user type. Cannot submit feedback.";



        }



    }



    



    



}